<?php

namespace Tests\Feature;

use App\Models\Assignment;
use App\Models\Batch;
use App\Models\Lecture;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Closure;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/** More rows must not mean more queries. */
class QueryCountTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_lists(): void
    {
        $this->actingAs(User::factory()->admin()->create());
        $urls = [
            route('admin.users.index'),
            route('admin.batches.index'),
            route('admin.reports.index'),
            route('admin.dashboard'),
        ];

        $this->assertSameQueryCount($urls, function (): void {
            $subject = Subject::factory()->create();
            $assignment = Assignment::factory()->for($subject)->create();
            Submission::factory()->for($assignment)->create();
        });
    }

    public function test_teacher_lists(): void
    {
        $subject = Subject::factory()->create();
        $assignment = Assignment::factory()->for($subject)->create();
        $this->actingAs($subject->teacher);
        $urls = [
            route('teacher.dashboard'),
            route('teacher.batches.index'),
            route('teacher.batches.show', $subject->batch),
            route('teacher.subjects.index'),
            route('teacher.subjects.show', $subject),
            route('teacher.assignments.show', $assignment),
        ];

        $this->assertSameQueryCount($urls, function () use ($subject, $assignment): void {
            Subject::factory()->for($subject->teacher, 'teacher')->create();
            Lecture::factory()->for($subject)->create();
            $student = User::factory()->for($subject->batch)->create();
            Submission::factory()->for($assignment)->for($student, 'student')->create();
            $other = Assignment::factory()->for($subject)->create();
            Submission::factory()->for($other)->for($student, 'student')->create();
        });
    }

    public function test_student_lists(): void
    {
        $batch = Batch::factory()->create();
        $student = User::factory()->for($batch)->create();
        $subject = Subject::factory()->for($batch)->create();
        $this->actingAs($student);
        $urls = [
            route('student.dashboard'),
            route('student.subjects.index'),
            route('student.subjects.show', $subject),
        ];

        $this->assertSameQueryCount($urls, function () use ($batch, $student, $subject): void {
            Subject::factory()->for($batch)->create();
            Lecture::factory()->for($subject)->create();
            Assignment::factory()->for($subject)->create();
            $graded = Assignment::factory()->for($subject)->create();
            Submission::factory()->for($graded)->for($student, 'student')->graded()->create();
        });
    }

    /** @param array<int, string> $urls */
    private function assertSameQueryCount(array $urls, Closure $addRows): void
    {
        $addRows();
        $before = array_map($this->countQueries(...), $urls);

        $addRows();
        $addRows();
        $after = array_map($this->countQueries(...), $urls);

        $this->assertSame(array_combine($urls, $before), array_combine($urls, $after));
    }

    private function countQueries(string $url): int
    {
        DB::flushQueryLog();
        DB::enableQueryLog();
        $this->get($url)->assertOk();
        DB::disableQueryLog();

        return count(DB::getQueryLog());
    }
}

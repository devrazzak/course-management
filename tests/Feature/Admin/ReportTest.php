<?php

namespace Tests\Feature\Admin;

use App\Enums\Term;
use App\Enums\UserStatus;
use App\Models\Assignment;
use App\Models\Batch;
use App\Models\Lecture;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ReportTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_the_report_sums_the_activity_of_each_batch(): void
    {
        $subject = Subject::factory()->create();
        Subject::factory()->for($subject->batch)->archived()->create();
        $newer = Subject::factory()->create();
        Subject::factory()->create(['term' => Term::Spring, 'year' => 2020]);
        Lecture::factory()->for($subject)->count(2)->create();
        $this->workIn($subject);

        $this->get(route('admin.reports.index'))->assertInertia(fn ($page) => $page
            ->component('admin/reports/index')
            ->where('semester', 'fall-2026')
            ->has('batches', 2)
            ->where('batches.0.id', $newer->batch_id)
            ->where('batches.1.students', 3)
            ->where('batches.1.totals', [
                'subjects' => 2,
                'lectures' => 2,
                'assignments' => 2,
                'submissions' => 3,
                'graded' => 1,
                // 3 active students × 2 assignments, plus the submission of the disabled one
                'expected' => 7,
            ]));
    }

    public function test_the_batch_report_counts_each_of_its_subjects(): void
    {
        $subject = Subject::factory()->create();
        Subject::factory()->create();
        $this->workIn($subject);

        $this->get(route('admin.reports.batches.show', $subject->batch))->assertInertia(fn ($page) => $page
            ->component('admin/reports/batch')
            ->has('subjects', 1)
            ->where('subjects.0.submissions_count', 3)
            ->where('subjects.0.graded_count', 1)
            ->where('subjects.0.expected_count', 7)
            ->where('totals.expected', 7));
    }

    public function test_the_batch_report_is_exported_with_only_its_subjects(): void
    {
        $subject = Subject::factory()->create(['code' => 'IN-1']);
        Subject::factory()->create(['code' => 'OUT-1']);

        $response = $this->get(route('admin.reports.batches.export', $subject->batch))
            ->assertDownload('subject-report-'.str($subject->batch->name)->slug().'-fall-2026.csv');

        $csv = $response->streamedContent();
        $this->assertStringContainsString('IN-1', $csv);
        $this->assertStringNotContainsString('OUT-1', $csv);
    }

    public function test_the_report_is_exported_as_csv(): void
    {
        $subject = Subject::factory()->create(['code' => 'A-1', 'title' => '=HYPERLINK("x")']);

        $response = $this->get(route('admin.reports.export', ['semester' => 'fall-2026']))
            ->assertDownload('subject-report-fall-2026.csv');

        $csv = $response->streamedContent();
        $this->assertStringContainsString('Code,Title,Batch,Teacher,Semester', $csv);
        $this->assertStringContainsString("A-1,\"'=HYPERLINK(\"\"x\"\")\",{$subject->batch->name}", $csv);
    }

    public function test_other_roles_cannot_see_reports(): void
    {
        foreach (['teacher', 'student'] as $role) {
            $this->actingAs(User::factory()->{$role}()->create());

            $this->get(route('admin.reports.index'))->assertForbidden();
            $this->get(route('admin.reports.export'))->assertForbidden();
            $batch = Batch::factory()->create();
            $this->get(route('admin.reports.batches.show', $batch))->assertForbidden();
            $this->get(route('admin.reports.batches.export', $batch))->assertForbidden();
        }
    }

    /** Three active students, two assignments; two of them and a since disabled student submitted the first one. */
    private function workIn(Subject $subject): void
    {
        $students = User::factory()->for($subject->batch)->count(3)->create();
        $disabled = User::factory()->for($subject->batch)->status(UserStatus::Disabled)->create();
        $first = Assignment::factory()->for($subject)->create();
        Assignment::factory()->for($subject)->create();
        Submission::factory()->for($first)->for($students[0], 'student')->create();
        Submission::factory()->for($first)->for($students[1], 'student')->graded()->create();
        Submission::factory()->for($first)->for($disabled, 'student')->create();
    }
}

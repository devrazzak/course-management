<?php

namespace Tests\Feature\Teacher;

use App\Enums\Term;
use App\Models\Assignment;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AssignmentListTest extends TestCase
{
    use RefreshDatabase;

    private Subject $subject;

    protected function setUp(): void
    {
        parent::setUp();

        $this->subject = Subject::factory()->create();
        $this->actingAs($this->subject->teacher);
    }

    public function test_the_all_tab_lists_the_latest_semester_newest_first(): void
    {
        $older = Assignment::factory()->for($this->subject)->create();
        $newer = Assignment::factory()->for($this->subject)->create();
        $spring = Subject::factory()->for($this->subject->teacher, 'teacher')->create(['term' => Term::Spring, 'year' => 2025]);
        Assignment::factory()->for($spring)->create();
        Assignment::factory()->for(Subject::factory()->archived()->for($this->subject->teacher, 'teacher'))->create();
        Assignment::factory()->create();

        $this->get(route('teacher.assignments.index'))
            ->assertInertia(fn ($page) => $page
                ->component('teacher/assignments/index')
                ->where('semester', 'fall-2026')
                ->has('semesters', 2)
                ->has('assignments.data', 2)
                ->where('assignments.data.0.id', $newer->id)
                ->where('assignments.data.0.subject_title', $this->subject->title)
                ->where('assignments.data.0.batch_name', $this->subject->batch->name)
                ->where('assignments.data.1.id', $older->id));
    }

    public function test_another_semester_can_be_chosen(): void
    {
        $spring = Subject::factory()->for($this->subject->teacher, 'teacher')->create(['term' => Term::Spring, 'year' => 2025]);
        $assignment = Assignment::factory()->for($spring)->create();
        Assignment::factory()->for($this->subject)->create();

        $this->get(route('teacher.assignments.index', ['semester' => 'spring-2025']))
            ->assertInertia(fn ($page) => $page
                ->where('semester', 'spring-2025')
                ->has('assignments.data', 1)
                ->where('assignments.data.0.id', $assignment->id));
    }

    public function test_the_marking_tab_lists_work_to_mark_earliest_deadline_first(): void
    {
        $second = $this->waiting(2);
        $first = $this->waiting(-1);
        $graded = Assignment::factory()->for($this->subject)->create();
        Submission::factory()->for($graded)->graded()->create();
        Submission::factory()->create();

        $this->get(route('teacher.assignments.index'))
            ->assertInertia(fn ($page) => $page
                ->has('toMark.data', 2)
                ->where('toMark.data.0.id', $first->id)
                ->where('toMark.data.0.ungraded_count', 1)
                ->where('toMark.data.1.id', $second->id));
    }

    public function test_the_closed_tab_lists_the_closed_assignments_of_the_semester(): void
    {
        $older = $this->waiting(-5);
        $newer = Assignment::factory()->for($this->subject)->create(['due_at' => now()->subDay()]);
        Assignment::factory()->for($this->subject)->create(['due_at' => now()->subDay(), 'allow_late' => true]);
        Assignment::factory()->for($this->subject)->create(['due_at' => now()->addDay()]);

        $this->get(route('teacher.assignments.index'))
            ->assertInertia(fn ($page) => $page
                ->has('assignments.data', 4)
                ->has('closed.data', 2)
                ->where('closed.data.0.id', $newer->id)
                ->where('closed.data.0.ungraded_count', 0)
                ->where('closed.data.1.id', $older->id)
                ->where('closed.data.1.ungraded_count', 1)
                ->where('closed.links.first', fn (string $url): bool => str_contains($url, 'tab=closed')));
    }

    public function test_each_tab_pages_on_its_own(): void
    {
        config(['course.pagination.per_page' => 2]);
        foreach ([1, 2, 3] as $days) {
            $this->waiting($days);
        }

        $this->get(route('teacher.assignments.index', ['to_mark_page' => 2]))
            ->assertInertia(fn ($page) => $page
                ->where('assignments.meta.current_page', 1)
                ->where('toMark.meta.current_page', 2)
                ->has('toMark.data', 1)
                ->where('toMark.links.prev', fn (string $url): bool => str_contains($url, 'tab=to-mark')));
    }

    public function test_the_dashboard_shows_the_earliest_deadlines_first(): void
    {
        config(['course.dashboard.list_size' => 2]);
        $this->waiting(5);
        $first = $this->waiting(-3);
        $second = $this->waiting(1);

        $this->get(route('teacher.dashboard'))
            ->assertInertia(fn ($page) => $page
                ->where('stats.assignments_to_mark', 3)
                ->has('toGrade', 2)
                ->where('toGrade.0.id', $first->id)
                ->where('toGrade.1.id', $second->id));
    }

    public function test_only_teachers_open_the_assignments_page(): void
    {
        foreach ([User::factory()->admin()->create(), User::factory()->student()->create()] as $user) {
            $this->actingAs($user)->get(route('teacher.assignments.index'))->assertForbidden();
        }
    }

    /** An assignment of the subject, due in the given days, with one submission still to mark. */
    private function waiting(int $days): Assignment
    {
        $assignment = Assignment::factory()->for($this->subject)->create(['due_at' => now()->addDays($days)]);
        Submission::factory()->for($assignment)->create();

        return $assignment;
    }
}

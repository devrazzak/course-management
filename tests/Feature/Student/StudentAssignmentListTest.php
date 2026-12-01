<?php

namespace Tests\Feature\Student;

use App\Enums\Term;
use App\Models\Assignment;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class StudentAssignmentListTest extends TestCase
{
    use RefreshDatabase;

    private User $student;

    private Subject $subject;

    protected function setUp(): void
    {
        parent::setUp();

        $this->student = User::factory()->student()->create();
        $this->subject = Subject::factory()->for($this->student->batch)->create();
        $this->actingAs($this->student);
    }

    public function test_the_list_shows_the_latest_semester_of_the_own_batch_earliest_deadline_first(): void
    {
        $later = Assignment::factory()->for($this->subject)->create(['due_at' => now()->addDays(5)]);
        $sooner = Assignment::factory()->for($this->subject)->create(['due_at' => now()->addDay()]);
        $older = Subject::factory()->for($this->student->batch)->create(['term' => Term::Spring, 'year' => 2025]);
        Assignment::factory()->for($older)->create();
        Assignment::factory()->for(Subject::factory()->for($this->student->batch)->archived())->create();
        Assignment::factory()->create();

        $this->get(route('student.assignments.index'))
            ->assertInertia(fn ($page) => $page
                ->component('student/assignments/index')
                ->where('semester', 'fall-2026')
                ->has('semesters', 2)
                ->has('assignments', 2)
                ->where('assignments.0.id', $sooner->id)
                ->where('assignments.0.subject_title', $this->subject->title)
                ->where('assignments.1.id', $later->id));
    }

    public function test_another_semester_can_be_chosen(): void
    {
        $older = Subject::factory()->for($this->student->batch)->create(['term' => Term::Spring, 'year' => 2025]);
        $assignment = Assignment::factory()->for($older)->create();
        Assignment::factory()->for($this->subject)->create();

        $this->get(route('student.assignments.index', ['semester' => 'spring-2025']))
            ->assertInertia(fn ($page) => $page
                ->where('semester', 'spring-2025')
                ->has('assignments', 1)
                ->where('assignments.0.id', $assignment->id));
    }

    public function test_each_assignment_carries_only_the_own_submission(): void
    {
        $assignment = Assignment::factory()->for($this->subject)->create();
        Submission::factory()->for($assignment)->for($this->student, 'student')->graded()->create();
        Submission::factory()->for($assignment)->create();

        $this->get(route('student.assignments.index'))
            ->assertInertia(fn ($page) => $page->where('assignments.0.status', 'graded'));
    }

    public function test_only_students_open_the_assignments_page(): void
    {
        foreach ([User::factory()->admin()->create(), User::factory()->teacher()->create()] as $user) {
            $this->actingAs($user)->get(route('student.assignments.index'))->assertForbidden();
        }
    }
}

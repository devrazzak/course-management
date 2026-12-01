<?php

namespace Tests\Feature\Student;

use App\Models\Assignment;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class OwnSubmissionTest extends TestCase
{
    use RefreshDatabase;

    private User $student;

    private Subject $subject;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('local');
        $this->travelTo('2026-11-30 10:00:00');
        $this->student = User::factory()->student()->create();
        $this->subject = Subject::factory()->for($this->student->batch)->create();
        $this->actingAs($this->student);
    }

    public function test_the_assignment_page_shows_the_own_submission_and_marks(): void
    {
        $assignment = $this->assignment();
        Submission::factory()->for($assignment)->graded()->create();
        Submission::factory()->for($assignment)->for($this->student, 'student')->graded()
            ->create(['marks' => 17.25, 'feedback' => 'Well done.']);

        $this->get(route('student.assignments.show', $assignment))->assertInertia(fn ($page) => $page
            ->component('student/assignments/show')
            ->where('submission.marks', 17.25)
            ->where('submission.feedback', 'Well done.')
            ->where('submission.status', 'graded')
            ->where('blockReason', 'Your submission is graded and cannot be replaced.'));
    }

    public function test_the_assignment_page_works_without_a_submission(): void
    {
        $this->get(route('student.assignments.show', $this->assignment()))
            ->assertInertia(fn ($page) => $page->where('submission', null)->where('blockReason', null));
    }

    public function test_a_student_downloads_only_their_own_submission(): void
    {
        $assignment = $this->assignment(['title' => 'Task']);
        $this->submit($assignment);
        $classmate = User::factory()->for($this->student->batch)->create();
        $other = Submission::factory()->for($assignment)->for($classmate, 'student')->create();

        $this->get(route('student.submissions.download', $assignment->submissions()->firstWhere('student_id', $this->student->id)))
            ->assertDownload("{$this->student->university_id}-task.pdf");
        $this->get(route('student.submissions.download', $other))->assertForbidden();
    }

    public function test_a_student_views_only_their_own_pdf_submission(): void
    {
        $assignment = $this->assignment(['title' => 'Task']);
        $this->submit($assignment);
        $classmate = User::factory()->for($this->student->batch)->create();
        $other = Submission::factory()->for($assignment)->for($classmate, 'student')->create();
        $own = $assignment->submissions()->firstWhere('student_id', $this->student->id);

        $this->assertShownAsPdf($this->get(route('student.submissions.view', $own)), "{$this->student->university_id}-task.pdf");
        $this->get(route('student.submissions.view', $other))->assertForbidden();
        $this->get(route('student.assignments.show', $assignment))
            ->assertInertia(fn ($page) => $page->where('submission.is_pdf', true));
    }

    /** @param array<string, mixed> $attributes */
    private function assignment(array $attributes = []): Assignment
    {
        return Assignment::factory()->for($this->subject)->create($attributes);
    }

    private function submit(Assignment $assignment, string $name = 'work.pdf', int $kilobytes = 100): TestResponse
    {
        return $this->post(route('student.assignments.submission.store', $assignment), [
            'file' => UploadedFile::fake()->create($name, $kilobytes),
        ]);
    }
}

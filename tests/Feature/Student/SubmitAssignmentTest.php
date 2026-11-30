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
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class SubmitAssignmentTest extends TestCase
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

    public function test_a_student_submits_before_the_deadline(): void
    {
        $assignment = $this->assignment();

        $this->submit($assignment)->assertSessionHas('success');

        $submission = $assignment->submissions()->sole();
        $this->assertSame($this->student->id, $submission->student_id);
        $this->assertSame('2026-11-30 10:00:00', $submission->submitted_at->toDateTimeString());
        $this->assertFalse($submission->is_late);
        $this->assertStringStartsWith("submissions/{$assignment->id}/", $submission->file_path);
        Storage::disk('local')->assertExists($submission->file_path);
    }

    public function test_submitting_again_replaces_the_file(): void
    {
        $assignment = $this->assignment();
        $this->submit($assignment);
        $first = $assignment->submissions()->sole();
        $this->travel(1)->hours();

        $this->submit($assignment, 'second.zip')->assertSessionHasNoErrors();

        $second = $assignment->submissions()->sole();
        $this->assertSame($first->id, $second->id);
        $this->assertSame('2026-11-30 11:00:00', $second->submitted_at->toDateTimeString());
        Storage::disk('local')->assertMissing($first->file_path);
        Storage::disk('local')->assertExists($second->file_path);
    }

    public function test_submitting_exactly_at_the_deadline_is_accepted_and_not_late(): void
    {
        $assignment = $this->assignment(['due_at' => now()]);

        $this->submit($assignment)->assertSessionHasNoErrors();

        $this->assertFalse($assignment->submissions()->sole()->is_late);
    }

    public function test_a_closed_assignment_is_rejected(): void
    {
        $assignment = $this->assignment(['due_at' => now()->subSecond()]);

        $this->submit($assignment)->assertSessionHasErrors('file');

        $this->assertDatabaseEmpty('submissions');
        $this->assertSame([], Storage::disk('local')->allFiles());
    }

    public function test_replacing_after_the_deadline_is_rejected(): void
    {
        $assignment = $this->assignment();
        $this->submit($assignment);
        $path = $assignment->submissions()->sole()->file_path;
        $this->travel(2)->weeks();

        $this->submit($assignment)->assertSessionHasErrors('file');

        Storage::disk('local')->assertExists($path);
    }

    public function test_a_late_submission_is_accepted_when_allowed(): void
    {
        $assignment = $this->assignment(['due_at' => now()->subDay(), 'allow_late' => true]);

        $this->submit($assignment)->assertSessionHasNoErrors();

        $this->assertTrue($assignment->submissions()->sole()->is_late);
    }

    public function test_extending_the_deadline_opens_the_assignment_again(): void
    {
        $assignment = $this->assignment(['due_at' => now()->subDay()]);
        $assignment->update(['due_at' => now()->addDay()]);

        $this->submit($assignment)->assertSessionHasNoErrors();
    }

    public function test_a_graded_submission_cannot_be_replaced(): void
    {
        $assignment = $this->assignment();
        $submission = Submission::factory()->for($assignment)->for($this->student, 'student')->graded()->create();

        $this->submit($assignment)->assertSessionHasErrors('file');

        $this->assertSame($submission->file_path, $submission->fresh()->file_path);
    }

    #[DataProvider('badFiles')]
    public function test_the_file_type_and_size_are_checked(string $name, int $kilobytes): void
    {
        $this->submit($this->assignment(), $name, $kilobytes)->assertSessionHasErrors('file');
    }

    /** @return array<string, array{string, int}> */
    public static function badFiles(): array
    {
        return ['type' => ['work.exe', 10], 'size' => ['work.pdf', 10 * 1024 + 1]];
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

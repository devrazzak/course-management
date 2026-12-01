<?php

namespace Tests\Feature\Teacher;

use App\Enums\UserStatus;
use App\Models\Assignment;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class GradeSubmissionTest extends TestCase
{
    use RefreshDatabase;

    private Subject $subject;

    private Assignment $assignment;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('local');
        $this->subject = Subject::factory()->create();
        $this->assignment = Assignment::factory()->for($this->subject)->create([
            'title' => 'Task', 'due_at' => now()->subDay(), 'total_marks' => 20,
        ]);
        $this->actingAs($this->subject->teacher);
    }

    public function test_the_roster_shows_submitted_late_graded_and_missing_students(): void
    {
        $this->submissionOf($this->student('S-1'), ['submitted_at' => now()->subDays(2)]);
        $this->submissionOf($this->student('S-2'), ['submitted_at' => now()]);
        $this->student('S-3');
        $this->submissionOf($this->student('S-4'), ['marks' => 12.5, 'graded_at' => now()]);

        $this->get(route('teacher.assignments.show', $this->assignment))->assertInertia(fn ($page) => $page
            ->has('roster', 4)
            ->where('roster.0.submission.status', 'submitted')
            ->where('roster.1.submission.status', 'late')
            ->where('roster.2.submission', null)
            ->where('roster.3.submission.status', 'graded')
            ->where('roster.3.submission.marks', 12.5));
    }

    public function test_the_roster_keeps_submissions_of_students_who_left_and_hides_disabled_ones(): void
    {
        $moved = User::factory()->student()->create();
        $this->submissionOf($moved);
        $this->student('S-1')->update(['status' => UserStatus::Disabled]);

        $this->get(route('teacher.assignments.show', $this->assignment))
            ->assertInertia(fn ($page) => $page->has('roster', 1)->where('roster.0.id', $moved->id));
    }

    public function test_a_submission_can_be_downloaded(): void
    {
        $path = UploadedFile::fake()->create('work.zip', 10)->store('submissions/1', 'local');
        $submission = $this->submissionOf($this->student('2023100001'), ['file_path' => $path]);

        $this->get(route('teacher.submissions.download', $submission))->assertDownload('2023100001-task.zip');
    }

    public function test_a_pdf_submission_opens_in_the_browser_and_a_zip_does_not(): void
    {
        $pdf = UploadedFile::fake()->create('work.pdf', 10)->store('submissions/1', 'local');
        $zip = UploadedFile::fake()->create('work.zip', 10)->store('submissions/1', 'local');
        $submission = $this->submissionOf($this->student('2023100001'), ['file_path' => $pdf]);
        $zipped = $this->submissionOf($this->student('2023100002'), ['file_path' => $zip]);

        $this->assertShownAsPdf($this->get(route('teacher.submissions.view', $submission)), '2023100001-task.pdf');
        $this->get(route('teacher.submissions.view', $zipped))->assertNotFound();
    }

    public function test_marks_and_feedback_are_saved(): void
    {
        $submission = $this->submissionOf($this->student('S-1'));

        $this->patch(route('teacher.submissions.grade', $submission), ['marks' => '17.25', 'feedback' => 'Good.'])
            ->assertSessionHas('success');

        $submission->refresh();
        $this->assertSame('17.25', $submission->marks);
        $this->assertSame('Good.', $submission->feedback);
        $this->assertNotNull($submission->graded_at);
    }

    public function test_feedback_is_optional_and_zero_is_a_valid_mark(): void
    {
        $submission = $this->submissionOf($this->student('S-1'));

        $this->patch(route('teacher.submissions.grade', $submission), ['marks' => '0'])
            ->assertSessionHasNoErrors();

        $this->assertTrue($submission->refresh()->is_graded);
        $this->assertNull($submission->feedback);
    }

    #[DataProvider('badMarks')]
    public function test_marks_are_validated(mixed $marks): void
    {
        $submission = $this->submissionOf($this->student('S-1'));

        $this->patch(route('teacher.submissions.grade', $submission), ['marks' => $marks])
            ->assertSessionHasErrors('marks');

        $this->assertFalse($submission->refresh()->is_graded);
    }

    /** @return array<string, array{mixed}> */
    public static function badMarks(): array
    {
        return [
            'missing' => [''],
            'negative' => ['-1'],
            'above the total' => ['20.01'],
            'three decimals' => ['10.125'],
            'not a number' => ['ten'],
        ];
    }

    public function test_feedback_has_at_most_2000_characters(): void
    {
        $submission = $this->submissionOf($this->student('S-1'));

        $this->patch(route('teacher.submissions.grade', $submission), [
            'marks' => '10',
            'feedback' => str_repeat('a', 2001),
        ])->assertSessionHasErrors('feedback');
    }

    public function test_marks_can_be_corrected(): void
    {
        $submission = $this->submissionOf($this->student('S-1'), ['marks' => 5, 'graded_at' => now()]);

        $this->patch(route('teacher.submissions.grade', $submission), ['marks' => '15']);

        $this->assertSame('15.00', $submission->refresh()->marks);
    }

    public function test_submissions_of_another_teacher_are_forbidden(): void
    {
        $submission = Submission::factory()->create();

        $this->get(route('teacher.submissions.download', $submission))->assertForbidden();
        $this->get(route('teacher.submissions.view', $submission))->assertForbidden();
        $this->patch(route('teacher.submissions.grade', $submission), ['marks' => '10'])->assertForbidden();
    }

    public function test_other_roles_cannot_grade(): void
    {
        $student = $this->student('S-1');
        $submission = $this->submissionOf($student);

        $this->actingAs($student);

        $this->get(route('teacher.assignments.show', $this->assignment))->assertForbidden();
        $this->get(route('teacher.submissions.download', $submission))->assertForbidden();
        $this->get(route('teacher.submissions.view', $submission))->assertForbidden();
        $this->patch(route('teacher.submissions.grade', $submission), ['marks' => '20'])->assertForbidden();
    }

    private function student(string $universityId): User
    {
        return User::factory()->for($this->subject->batch)->create(['university_id' => $universityId]);
    }

    /** @param array<string, mixed> $attributes */
    private function submissionOf(User $student, array $attributes = []): Submission
    {
        return Submission::factory()->for($this->assignment)->for($student, 'student')->create($attributes);
    }
}

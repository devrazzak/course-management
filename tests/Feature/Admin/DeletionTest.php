<?php

namespace Tests\Feature\Admin;

use App\Models\Assignment;
use App\Models\Batch;
use App\Models\Lecture;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class DeletionTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    private Subject $subject;

    private Submission $submission;

    private User $student;

    /** Another batch with the same kind of content, which must stay. */
    private Submission $other;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('local');
        $this->actingAs($this->admin = User::factory()->admin()->create());
        $this->subject = Subject::factory()->create();
        $this->student = User::factory()->for($this->subject->batch)->create(['avatar_path' => $this->file('avatar')]);
        $this->submission = $this->content($this->subject, $this->student, 'mine');
        $otherSubject = Subject::factory()->create();
        $this->other = $this->content($otherSubject, User::factory()->for($otherSubject->batch)->create(), 'other');
    }

    public function test_the_admin_deletes_an_assignment_with_its_submissions(): void
    {
        $assignment = $this->submission->assignment;

        $this->delete(route('teacher.assignments.destroy', $assignment))->assertRedirect();

        $this->assertModelMissing($assignment);
        $this->assertModelMissing($this->submission);
        Storage::disk('local')->assertMissing(['mine-question', 'mine-answer']);
        Storage::disk('local')->assertExists(['mine-lecture', 'other-question', 'other-answer']);
    }

    public function test_the_admin_deletes_a_subject_with_everything_inside(): void
    {
        $this->delete(route('teacher.subjects.destroy', $this->subject))->assertRedirect();

        $this->assertModelMissing($this->subject);
        $this->assertModelExists($this->student);
        $this->assertOnlyTheOtherContentIsLeft();
    }

    public function test_the_admin_deletes_a_batch_with_its_students_and_subjects(): void
    {
        $batch = $this->subject->batch;

        $this->get(route('admin.batches.show', $batch))->assertInertia(fn ($page) => $page
            ->where('canDelete', true)
            ->where('contents', [
                'students' => 1, 'subjects' => 1, 'lectures' => 1, 'assignments' => 1, 'submissions' => 1,
            ]));
        $this->delete(route('admin.batches.destroy', $batch))->assertRedirect(route('admin.batches.index'));

        $this->assertModelMissing($batch);
        $this->assertModelMissing($this->student);
        $this->assertModelExists($this->subject->teacher);
        $this->assertOnlyTheOtherContentIsLeft();
        Storage::disk('local')->assertMissing('avatar');
    }

    public function test_the_admin_deletes_a_teacher_with_their_subjects_but_keeps_their_batches(): void
    {
        $teacher = $this->subject->teacher;
        $created = Batch::factory()->for($teacher, 'creator')->create();
        $member = User::factory()->for($created)->create();

        $this->delete(route('admin.users.destroy', $teacher))->assertSessionHasNoErrors();

        $this->assertModelMissing($teacher);
        $this->assertModelMissing($this->subject);
        $this->assertModelExists($this->student);
        $this->assertModelExists($member);
        $this->assertSame($this->admin->id, $created->refresh()->created_by);
        $this->assertOnlyTheOtherContentIsLeft();
    }

    public function test_the_admin_deletes_a_student_with_their_submissions(): void
    {
        $this->delete(route('admin.users.destroy', $this->student))->assertRedirect();

        $this->assertModelMissing($this->student);
        $this->assertModelMissing($this->submission);
        $this->assertModelExists($this->submission->assignment);
        Storage::disk('local')->assertMissing(['mine-answer', 'avatar']);
        Storage::disk('local')->assertExists(['mine-question', 'mine-lecture', 'other-answer']);
    }

    public function test_the_admin_cannot_delete_the_own_account_but_can_delete_another_admin(): void
    {
        $this->delete(route('admin.users.destroy', $this->admin))->assertForbidden();
        $this->assertModelExists($this->admin);

        $second = User::factory()->admin()->create();
        $this->delete(route('admin.users.destroy', $second))->assertRedirect();
        $this->assertModelMissing($second);
    }

    public function test_a_teacher_still_cannot_delete_what_has_content(): void
    {
        $assignment = $this->submission->assignment;
        $this->actingAs($this->subject->teacher);

        $this->delete(route('teacher.assignments.destroy', $assignment))->assertForbidden();
        $this->delete(route('teacher.subjects.destroy', $this->subject))->assertForbidden();
        $this->delete(route('teacher.batches.destroy', $this->subject->batch))->assertForbidden();
        $this->assertModelExists($this->submission);
    }

    /** One lecture, and one assignment with a question file and a submission. */
    private function content(Subject $subject, User $student, string $name): Submission
    {
        Lecture::factory()->for($subject)->create(['file_path' => $this->file("{$name}-lecture")]);
        $assignment = Assignment::factory()->for($subject)
            ->create(['attachment_path' => $this->file("{$name}-question")]);

        return Submission::factory()->for($assignment)->for($student, 'student')
            ->create(['file_path' => $this->file("{$name}-answer")]);
    }

    private function file(string $path): string
    {
        Storage::disk('local')->put($path, 'content');

        return $path;
    }

    private function assertOnlyTheOtherContentIsLeft(): void
    {
        $this->assertDatabaseCount('lectures', 1);
        $this->assertDatabaseCount('assignments', 1);
        $this->assertDatabaseCount('submissions', 1);
        $this->assertModelExists($this->other);
        Storage::disk('local')->assertMissing(['mine-lecture', 'mine-question', 'mine-answer']);
        Storage::disk('local')->assertExists(['other-lecture', 'other-question', 'other-answer']);
    }
}

<?php

namespace Tests\Feature\Teacher;

use App\Enums\Exam;
use App\Models\Assignment;
use App\Models\Subject;
use App\Models\Submission;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AssignmentTest extends TestCase
{
    use RefreshDatabase;

    private Subject $subject;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('local');
        $this->travelTo('2026-11-30 10:00:00');
        $this->subject = Subject::factory()->create(['code' => 'CSE-4205']);
        $this->actingAs($this->subject->teacher);
    }

    public function test_an_assignment_is_created_with_a_private_attachment(): void
    {
        $this->post(route('teacher.subjects.assignments.store', $this->subject), [
            ...$this->payload(),
            'due_at' => '2026-12-05T23:59',
            'attachment' => UploadedFile::fake()->create('question.docx', 100),
        ])->assertSessionHasNoErrors()->assertRedirect($this->assignmentsTab());

        $assignment = $this->subject->assignments()->sole();
        $this->assertSame('2026-12-05T23:59:00+06:00', $assignment->due_at->toIso8601String());
        $this->assertSame(Exam::Final, $assignment->exam);
        $this->assertSame(30, $assignment->total_marks);
        $this->assertFalse($assignment->allow_late);
        $this->assertStringStartsWith("assignments/{$assignment->id}/", $assignment->attachment_path);
        Storage::disk('local')->assertExists($assignment->attachment_path);
    }

    public function test_the_old_create_page_redirects_to_the_assignments_of_the_subject(): void
    {
        $this->get(route('teacher.subjects.assignments.create', $this->subject))
            ->assertRedirect($this->assignmentsTab());
    }

    public function test_the_attachment_is_optional(): void
    {
        $this->post(route('teacher.subjects.assignments.store', $this->subject), [
            ...$this->payload(),
            'due_at' => '2026-12-05T23:59',
        ])->assertSessionHasNoErrors();

        $this->assertNull($this->subject->assignments()->sole()->attachment_path);
    }

    public function test_the_fields_are_validated(): void
    {
        $this->post(route('teacher.subjects.assignments.store', $this->subject), [
            'due_at' => '2026-11-30T09:59',
            'total_marks' => 0,
            'attachment' => UploadedFile::fake()->create('question.zip', 10),
        ])->assertSessionHasErrors(['exam', 'title', 'due_at', 'total_marks', 'allow_late', 'attachment']);
    }

    public function test_editing_never_changes_the_deadline(): void
    {
        $assignment = $this->assignment();

        $this->put(route('teacher.assignments.update', $assignment), [
            ...$this->payload(),
            'title' => 'New title',
            'allow_late' => true,
            'due_at' => '2027-01-01T00:00',
        ])->assertRedirect(route('teacher.assignments.show', $assignment));

        $updated = $assignment->fresh();
        $this->assertSame('New title', $updated->title);
        $this->assertTrue($updated->allow_late);
        $this->assertEquals($assignment->due_at, $updated->due_at);
    }

    public function test_a_new_attachment_replaces_the_old_file(): void
    {
        $assignment = $this->assignment(['attachment_path' => $this->storedFile()]);

        $this->put(route('teacher.assignments.update', $assignment), [
            ...$this->payload(),
            'attachment' => UploadedFile::fake()->create('new.pdf', 10),
        ])->assertSessionHasNoErrors();

        Storage::disk('local')->assertMissing($assignment->attachment_path);
        Storage::disk('local')->assertExists($assignment->refresh()->attachment_path);
    }

    public function test_the_attachment_can_be_removed(): void
    {
        $assignment = $this->assignment(['attachment_path' => $this->storedFile()]);
        $path = $assignment->attachment_path;

        $this->delete(route('teacher.assignments.remove-attachment', $assignment))->assertSessionHas('success');

        $this->assertNull($assignment->refresh()->attachment_path);
        Storage::disk('local')->assertMissing($path);
        $this->delete(route('teacher.assignments.remove-attachment', $assignment))->assertNotFound();
    }

    public function test_the_total_marks_cannot_go_below_given_marks(): void
    {
        $assignment = $this->assignment();
        Submission::factory()->for($assignment)->graded()->create(['marks' => 15.5]);
        $url = route('teacher.assignments.update', $assignment);

        $this->put($url, [...$this->payload(), 'total_marks' => 15])->assertSessionHasErrors('total_marks');
        $this->put($url, [...$this->payload(), 'total_marks' => 16])->assertSessionHasNoErrors();
    }

    public function test_the_attachment_can_be_downloaded(): void
    {
        $assignment = $this->assignment(['attachment_path' => $this->storedFile(), 'title' => 'First task']);

        $this->get(route('teacher.assignments.attachment', $assignment))
            ->assertDownload('cse-4205-first-task.pdf');
        $this->get(route('teacher.assignments.attachment', $this->assignment()))->assertNotFound();
    }

    public function test_a_pdf_attachment_opens_in_the_browser(): void
    {
        $assignment = $this->assignment(['attachment_path' => $this->storedFile(), 'title' => 'First task']);

        $this->assertShownAsPdf($this->get(route('teacher.assignments.attachment.view', $assignment)), 'cse-4205-first-task.pdf');
        $this->get(route('teacher.assignments.attachment.view', $this->assignment()))->assertNotFound();
    }

    public function test_the_subject_page_lists_assignments(): void
    {
        $assignment = $this->assignment();
        Submission::factory()->for($assignment)->count(2)->create();

        $this->get(route('teacher.subjects.show', $this->subject))->assertInertia(fn ($page) => $page
            ->has('assignments', 1)
            ->where('assignments.0.submissions_count', 2)
            ->where('assignments.0.is_closed', false)
            ->missing('assignments.0.attachment_path'));
    }

    public function test_the_assignment_of_another_teacher_is_forbidden(): void
    {
        $assignment = Assignment::factory()->create(['attachment_path' => 'assignments/1/file.pdf']);

        $this->get(route('teacher.subjects.assignments.create', $assignment->subject))->assertForbidden();
        $this->post(route('teacher.subjects.assignments.store', $assignment->subject), [
            ...$this->payload(),
            'due_at' => '2026-12-05T23:59',
        ])->assertForbidden();
        $this->get(route('teacher.assignments.show', $assignment))->assertForbidden();
        $this->get(route('teacher.assignments.edit', $assignment))->assertForbidden();
        $this->put(route('teacher.assignments.update', $assignment), $this->payload())->assertForbidden();
        $this->patch(route('teacher.assignments.deadline.update', $assignment), ['due_at' => '2027-05-05T10:00'])
            ->assertForbidden();
        $this->delete(route('teacher.assignments.destroy', $assignment))->assertForbidden();
        $this->get(route('teacher.assignments.attachment', $assignment))->assertForbidden();
        $this->delete(route('teacher.assignments.remove-attachment', $assignment))->assertForbidden();
    }

    /** @param array<string, mixed> $attributes */
    private function assignment(array $attributes = []): Assignment
    {
        return Assignment::factory()->for($this->subject)->create($attributes);
    }

    private function storedFile(): string
    {
        return UploadedFile::fake()->create('question.pdf', 10)->store('assignments/1', 'local');
    }

    /** @return array<string, mixed> */
    private function payload(): array
    {
        return ['exam' => 'final', 'title' => 'First task', 'total_marks' => 30, 'allow_late' => false];
    }

    private function assignmentsTab(): string
    {
        return route('teacher.subjects.show', ['subject' => $this->subject, 'tab' => 'assignments']);
    }
}

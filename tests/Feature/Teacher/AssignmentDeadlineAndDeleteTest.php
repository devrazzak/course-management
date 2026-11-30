<?php

namespace Tests\Feature\Teacher;

use App\Models\Assignment;
use App\Models\Subject;
use App\Models\Submission;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AssignmentDeadlineAndDeleteTest extends TestCase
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

    public function test_the_deadline_can_only_be_extended(): void
    {
        $assignment = $this->assignment(['due_at' => '2026-12-05 23:59:00', 'title' => 'Same']);
        $url = route('teacher.assignments.deadline.update', $assignment);

        $this->patch($url, ['due_at' => '2026-12-05T23:59'])->assertSessionHasErrors('due_at');
        $this->patch($url, ['due_at' => '2026-12-04T23:59'])->assertSessionHasErrors('due_at');
        $this->patch($url, ['due_at' => '2026-12-06T12:00', 'title' => 'Changed'])->assertSessionHasNoErrors();

        $assignment->refresh();
        $this->assertSame('2026-12-06 12:00:00', $assignment->due_at->toDateTimeString());
        $this->assertSame('Same', $assignment->title);
    }

    public function test_an_assignment_without_submissions_can_be_deleted(): void
    {
        $assignment = $this->assignment(['attachment_path' => $this->storedFile()]);

        $this->get(route('teacher.assignments.show', $assignment))
            ->assertInertia(fn ($page) => $page->where('canDelete', true));
        $this->delete(route('teacher.assignments.destroy', $assignment))
            ->assertRedirect(route('teacher.subjects.show', ['subject' => $this->subject, 'tab' => 'assignments']));

        $this->assertModelMissing($assignment);
        Storage::disk('local')->assertMissing($assignment->attachment_path);
    }

    public function test_an_assignment_with_submissions_cannot_be_deleted(): void
    {
        $assignment = $this->assignment();
        Submission::factory()->for($assignment)->create();

        $this->get(route('teacher.assignments.show', $assignment))
            ->assertInertia(fn ($page) => $page->where('canDelete', false));
        $this->delete(route('teacher.assignments.destroy', $assignment))->assertForbidden();

        $this->assertModelExists($assignment);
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
}

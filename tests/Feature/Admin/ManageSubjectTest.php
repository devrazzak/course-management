<?php

namespace Tests\Feature\Admin;

use App\Enums\UserStatus;
use App\Models\Assignment;
use App\Models\Batch;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ManageSubjectTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAs(User::factory()->admin()->create());
    }

    public function test_the_batch_page_offers_the_active_teachers_and_lists_archived_subjects(): void
    {
        $archived = Subject::factory()->archived()->create();
        Subject::factory()->for($archived->batch)->create();
        Subject::factory()->archived()->create();
        User::factory()->teacher()->status(UserStatus::Pending)->create();
        $activeTeachers = User::query()->where('role', 'teacher')->where('status', 'active')->count();

        $this->get(route('admin.batches.show', $archived->batch))
            ->assertInertia(fn ($page) => $page->has('teachers', $activeTeachers));
        $this->get(route('admin.batches.archived-subjects', $archived->batch))
            ->assertInertia(fn ($page) => $page
                ->component('admin/batches/archived-subjects')
                ->has('subjects', 1)
                ->where('subjects.0.id', $archived->id));
    }

    public function test_deleting_a_subject_returns_the_admin_to_its_batch(): void
    {
        $subject = Subject::factory()->create();

        $this->delete(route('teacher.subjects.destroy', $subject))
            ->assertRedirect(route('admin.batches.show', ['batch' => $subject->batch_id, 'tab' => 'subjects']));

        $this->assertModelMissing($subject);
    }

    public function test_the_admin_creates_a_subject_for_a_teacher(): void
    {
        $teacher = User::factory()->teacher()->create();

        $this->post(route('teacher.subjects.store'), $this->payload(['teacher_id' => $teacher->id]));

        $this->assertDatabaseHas('subjects', ['code' => 'CSE-1101', 'teacher_id' => $teacher->id]);
    }

    public function test_the_admin_must_choose_an_active_teacher(): void
    {
        $pending = User::factory()->teacher()->status(UserStatus::Pending)->create();
        $student = User::factory()->student()->create();

        foreach ([null, $pending->id, $student->id] as $teacherId) {
            $this->post(route('teacher.subjects.store'), $this->payload(['teacher_id' => $teacherId]))
                ->assertSessionHasErrors('teacher_id');
        }
        $this->assertDatabaseCount('subjects', 0);
    }

    public function test_a_teacher_cannot_create_a_subject_for_someone_else(): void
    {
        $teacher = User::factory()->teacher()->create();
        $other = User::factory()->teacher()->create();

        $this->actingAs($teacher)
            ->post(route('teacher.subjects.store'), $this->payload(['teacher_id' => $other->id]));

        $this->assertDatabaseHas('subjects', ['teacher_id' => $teacher->id]);
        $this->assertDatabaseMissing('subjects', ['teacher_id' => $other->id]);
    }

    public function test_the_admin_manages_the_content_of_any_subject(): void
    {
        $assignment = Assignment::factory()->create();
        $submission = Submission::factory()->for($assignment)->create();

        $this->get(route('teacher.subjects.show', $assignment->subject))->assertOk();
        $this->get(route('teacher.assignments.show', $assignment))->assertOk();
        $this->patch(route('teacher.subjects.archive', $assignment->subject))->assertRedirect();
        $this->patch(route('teacher.submissions.grade', $submission), ['marks' => 5])->assertSessionHasNoErrors();

        $this->assertTrue($assignment->subject->fresh()->is_archived);
        $this->assertNotNull($submission->fresh()->graded_at);
    }

    public function test_the_teacher_dashboard_batches_and_subject_lists_stay_teacher_only(): void
    {
        $this->get(route('teacher.dashboard'))->assertForbidden();
        $this->get(route('teacher.batches.index'))->assertForbidden();
        $this->get(route('teacher.subjects.index'))->assertForbidden();
        $this->get(route('teacher.subjects.archived'))->assertForbidden();
    }

    /**
     * @param  array<string, mixed>  $attributes
     * @return array<string, mixed>
     */
    private function payload(array $attributes): array
    {
        return [
            'batch_id' => Batch::factory()->create()->id,
            'code' => 'CSE-1101',
            'title' => 'Programming',
            'term' => 'fall',
            'year' => 2026,
            ...$attributes,
        ];
    }
}

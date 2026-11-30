<?php

namespace Tests\Feature\Teacher;

use App\Enums\Term;
use App\Models\Assignment;
use App\Models\Batch;
use App\Models\Lecture;
use App\Models\Subject;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SubjectTest extends TestCase
{
    use RefreshDatabase;

    private User $teacher;

    protected function setUp(): void
    {
        parent::setUp();

        $this->teacher = User::factory()->teacher()->create();
        $this->actingAs($this->teacher);
    }

    public function test_the_list_defaults_to_the_latest_semester_with_subjects(): void
    {
        $this->subject(['term' => Term::Fall, 'year' => 2025]);
        $this->subject(['term' => Term::Spring, 'year' => 2026]);
        $latest = $this->subject(['term' => Term::Summer, 'year' => 2026]);
        $this->subject(['term' => Term::Fall, 'year' => 2026, 'is_archived' => true]);
        Subject::factory()->create(['year' => 2027]);

        $this->get(route('teacher.subjects.index'))->assertInertia(fn ($page) => $page
            ->component('teacher/subjects/index')
            ->where('semester', 'summer-2026')
            ->where('semesters', [
                ['value' => 'summer-2026', 'label' => 'Summer 2026'],
                ['value' => 'spring-2026', 'label' => 'Spring 2026'],
                ['value' => 'fall-2025', 'label' => 'Fall 2025'],
            ])
            ->has('subjects', 1)
            ->where('subjects.0.id', $latest->id));
    }

    public function test_another_semester_can_be_chosen(): void
    {
        $old = $this->subject(['term' => Term::Spring, 'year' => 2025]);
        $this->subject(['term' => Term::Fall, 'year' => 2026]);

        $this->get(route('teacher.subjects.index', ['semester' => 'spring-2025']))
            ->assertInertia(fn ($page) => $page->has('subjects', 1)->where('subjects.0.id', $old->id));
    }

    public function test_the_list_works_without_subjects(): void
    {
        $this->get(route('teacher.subjects.index'))
            ->assertInertia(fn ($page) => $page->where('semester', null)->has('subjects', 0));
    }

    public function test_a_teacher_creates_a_subject_in_any_batch(): void
    {
        $batch = Batch::factory()->create();

        $this->post(route('teacher.subjects.store'), [...$this->payload(), 'batch_id' => $batch->id])
            ->assertSessionHas('success');

        $this->assertDatabaseHas('subjects', [
            ...$this->payload(),
            'batch_id' => $batch->id,
            'teacher_id' => $this->teacher->id,
            'is_archived' => false,
        ]);
    }

    public function test_the_code_is_unique_per_batch_and_semester(): void
    {
        $existing = $this->subject($this->payload());
        $data = [...$this->payload(), 'batch_id' => $existing->batch_id];

        $this->post(route('teacher.subjects.store'), $data)->assertSessionHasErrors('code');
        $this->post(route('teacher.subjects.store'), [...$data, 'term' => 'spring'])->assertSessionHasNoErrors();
        $this->post(route('teacher.subjects.store'), [...$data, 'batch_id' => Batch::factory()->create()->id])
            ->assertSessionHasNoErrors();
    }

    public function test_the_year_is_from_2000_to_next_year(): void
    {
        $this->travelTo('2026-11-30 10:00:00');
        $data = [...$this->payload(), 'batch_id' => Batch::factory()->create()->id];

        foreach ([1999, 2028] as $year) {
            $this->post(route('teacher.subjects.store'), [...$data, 'year' => $year])->assertSessionHasErrors('year');
        }

        $this->post(route('teacher.subjects.store'), [...$data, 'year' => 2027])->assertSessionHasNoErrors();
    }

    public function test_a_subject_can_be_edited_but_keeps_its_batch(): void
    {
        $subject = $this->subject($this->payload());
        $batchId = $subject->batch_id;

        $this->put(route('teacher.subjects.update', $subject), [
            ...$this->payload(),
            'title' => 'New Title',
            'batch_id' => Batch::factory()->create()->id,
        ])->assertRedirect(route('teacher.subjects.show', $subject));

        $subject->refresh();
        $this->assertSame('New Title', $subject->title);
        $this->assertSame($batchId, $subject->batch_id);
    }

    public function test_editing_cannot_take_the_code_of_another_subject(): void
    {
        $first = $this->subject($this->payload());
        $second = $this->subject(['batch_id' => $first->batch_id]);

        $this->put(route('teacher.subjects.update', $second), $this->payload())->assertSessionHasErrors('code');
    }

    public function test_a_subject_can_be_archived_and_restored(): void
    {
        $subject = $this->subject();

        $this->patch(route('teacher.subjects.archive', $subject));
        $this->get(route('teacher.subjects.index'))->assertInertia(fn ($page) => $page->has('subjects', 0));
        $this->get(route('teacher.subjects.archived'))
            ->assertInertia(fn ($page) => $page->has('subjects', 1)->where('subjects.0.id', $subject->id));

        $this->patch(route('teacher.subjects.restore', $subject));
        $this->get(route('teacher.subjects.index'))->assertInertia(fn ($page) => $page->has('subjects', 1));
        $this->get(route('teacher.subjects.archived'))->assertInertia(fn ($page) => $page->has('subjects', 0));
    }

    public function test_the_subject_of_another_teacher_is_forbidden(): void
    {
        $subject = Subject::factory()->create();

        $this->get(route('teacher.subjects.show', $subject))->assertForbidden();
        $this->get(route('teacher.subjects.edit', $subject))->assertForbidden();
        $this->put(route('teacher.subjects.update', $subject), $this->payload())->assertForbidden();
        $this->patch(route('teacher.subjects.archive', $subject))->assertForbidden();
        $this->patch(route('teacher.subjects.restore', $subject))->assertForbidden();
        $this->delete(route('teacher.subjects.destroy', $subject))->assertForbidden();
        $this->assertModelExists($subject);
    }

    public function test_an_empty_subject_can_be_deleted(): void
    {
        foreach ([$this->subject(), $this->subject(['is_archived' => true])] as $subject) {
            $this->get(route('teacher.subjects.show', $subject))
                ->assertInertia(fn ($page) => $page->where('canDelete', true));
            $this->delete(route('teacher.subjects.destroy', $subject))
                ->assertRedirect(route('teacher.subjects.index'));

            $this->assertModelMissing($subject);
        }
    }

    public function test_a_subject_with_a_lecture_or_an_assignment_cannot_be_deleted(): void
    {
        $withLecture = Lecture::factory()->for($this->subject())->create()->subject;
        $withAssignment = Assignment::factory()->for($this->subject())->create()->subject;

        foreach ([$withLecture, $withAssignment] as $subject) {
            $this->get(route('teacher.subjects.show', $subject))
                ->assertInertia(fn ($page) => $page->where('canDelete', false));
            $this->delete(route('teacher.subjects.destroy', $subject))->assertForbidden();

            $this->assertModelExists($subject);
        }
    }

    public function test_the_old_form_pages_redirect(): void
    {
        $subject = Subject::factory()->create();
        $this->actingAs($subject->teacher);

        $this->get('/teacher/subjects/create')->assertRedirect(route('teacher.subjects.index'));
        $this->get(route('teacher.subjects.edit', $subject))->assertRedirect(route('teacher.subjects.show', $subject));
    }

    public function test_other_roles_cannot_manage_subjects(): void
    {
        $subject = $this->subject();

        foreach (['admin', 'student'] as $role) {
            $this->actingAs(User::factory()->{$role}()->create());

            $this->get(route('teacher.subjects.index'))->assertForbidden();
            $this->get(route('teacher.subjects.show', $subject))->assertForbidden();
            $this->post(route('teacher.subjects.store'), $this->payload())->assertForbidden();
            $this->delete(route('teacher.subjects.destroy', $subject))->assertForbidden();
        }
    }

    /** @param array<string, mixed> $attributes */
    private function subject(array $attributes = []): Subject
    {
        return Subject::factory()->for($this->teacher, 'teacher')->create($attributes);
    }

    /** @return array<string, mixed> */
    private function payload(): array
    {
        return ['code' => 'CSE-1101', 'title' => 'Programming', 'term' => 'fall', 'year' => 2026];
    }
}

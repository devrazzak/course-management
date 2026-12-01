<?php

namespace Tests\Feature\Batches;

use App\Models\Batch;
use App\Models\Subject;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class BatchTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_admin_sees_every_batch(): void
    {
        Batch::factory()->count(2)->create();
        Subject::factory()->for(Batch::query()->first())->count(2)->create();

        $this->actingAs(User::factory()->admin()->create())
            ->get(route('admin.batches.index'))
            ->assertInertia(fn ($page) => $page
                ->component('admin/batches/index')
                ->has('batches.data', 2)
                ->where('batches.data.1.subjects_count', 2));
    }

    public function test_a_teacher_sees_batches_they_created_or_teach_in(): void
    {
        $teacher = User::factory()->teacher()->create();
        $taught = Batch::factory()->create();
        Subject::factory()->for($taught)->for($teacher, 'teacher')->create();
        Subject::factory()->for($taught)->for($teacher, 'teacher')->archived()->create();
        Subject::factory()->for($taught)->create();
        $created = Batch::factory()->for($teacher, 'creator')->create();
        Batch::factory()->create();

        $this->actingAs($teacher)
            ->get(route('teacher.batches.index'))
            ->assertInertia(fn ($page) => $page
                ->component('teacher/batches/index')
                ->has('batches.data', 2)
                ->where('batches.data.0.id', $created->id)
                ->where('batches.data.1.id', $taught->id)
                ->where('batches.data.1.subjects_count', 1));
    }

    public function test_a_teacher_cannot_open_a_batch_of_another_teacher(): void
    {
        $this->actingAs(User::factory()->teacher()->create())
            ->get(route('teacher.batches.show', Batch::factory()->create()))
            ->assertForbidden();
    }

    #[DataProvider('staff')]
    public function test_staff_can_create_a_batch(string $role): void
    {
        $user = User::factory()->{$role}()->create();

        $this->actingAs($user)->post(route("{$role}.batches.store"), ['number' => '70']);

        $this->assertDatabaseHas('batches', ['name' => 'Batch-70', 'created_by' => $user->id]);
    }

    public function test_only_the_number_of_a_batch_is_entered(): void
    {
        $this->actingAs(User::factory()->admin()->create());

        $this->post(route('admin.batches.store'), ['number' => '100'])->assertSessionHasNoErrors();

        $this->assertSame(['Batch-100'], Batch::query()->pluck('name')->all());
    }

    public function test_a_batch_number_is_a_number_from_1_to_9999(): void
    {
        $this->actingAs(User::factory()->admin()->create());

        foreach (['Batch-67', 'batch 67', '67A', '0', '067', '-67', '6.7', '12345'] as $number) {
            $this->post(route('admin.batches.store'), ['number' => $number])
                ->assertSessionHasErrors(['number' => 'Write a number from 1 to 9999, such as 67.']);
        }

        $this->assertSame(0, Batch::query()->count());
    }

    #[DataProvider('staff')]
    public function test_batch_names_are_unique(string $role): void
    {
        $batch = Batch::factory()->create(['name' => 'Batch-67']);

        $this->actingAs(User::factory()->{$role}()->create())
            ->post(route("{$role}.batches.store"), ['number' => '67'])
            ->assertSessionHasErrors(['number' => 'Batch-67 already exists.']);
    }

    #[DataProvider('staff')]
    public function test_the_batch_page_lists_its_students(string $role): void
    {
        $user = User::factory()->{$role}()->create();
        $batch = Batch::factory()->for($user, 'creator')->create();
        $student = User::factory()->for($batch)->create();
        User::factory()->student()->create();

        $this->actingAs($user)->get(route("{$role}.batches.show", $batch))
            ->assertInertia(fn ($page) => $page
                ->component("{$role}/batches/show")
                ->has('students.data', 1)
                ->where('students.data.0.university_id', $student->university_id)
                // Only the admin may delete a batch that has students
                ->where('canDelete', $role === 'admin'));
    }

    public function test_the_batch_page_of_the_admin_lists_the_active_subjects_by_semester(): void
    {
        $batch = Batch::factory()->create();
        $older = Subject::factory()->for($batch)->create(['term' => 'spring', 'year' => 2026]);
        $newer = Subject::factory()->count(2)->for($batch)->create(['term' => 'fall', 'year' => 2026]);
        Subject::factory()->for($batch)->archived()->create();
        Subject::factory()->create();

        $this->actingAs(User::factory()->admin()->create())->get(route('admin.batches.show', $batch))
            ->assertInertia(fn ($page) => $page
                ->where('batch.subjects_count', 3)
                ->where('semester', 'fall-2026')
                ->has('semesters', 2)
                ->has('subjects', 2)
                ->where('subjects.0.id', $newer[1]->id));

        $this->get(route('admin.batches.show', [$batch, 'semester' => 'spring-2026']))
            ->assertInertia(fn ($page) => $page->has('subjects', 1)->where('subjects.0.id', $older->id));
    }

    public function test_the_batch_page_of_a_teacher_lists_only_their_active_subjects_in_it(): void
    {
        $teacher = User::factory()->teacher()->create();
        $batch = Batch::factory()->for($teacher, 'creator')->create();
        $own = Subject::factory()->for($batch)->for($teacher, 'teacher')->create();
        Subject::factory()->for($batch)->for($teacher, 'teacher')->archived()->create();
        Subject::factory()->for($batch)->create();
        Subject::factory()->for($teacher, 'teacher')->create();

        $this->actingAs($teacher)->get(route('teacher.batches.show', $batch))
            ->assertInertia(fn ($page) => $page
                ->has('subjects', 1)
                ->where('subjects.0.id', $own->id));
    }

    public function test_the_batch_page_of_a_teacher_shows_one_semester_and_has_an_archive(): void
    {
        $teacher = User::factory()->teacher()->create();
        $batch = Batch::factory()->for($teacher, 'creator')->create();
        $mine = Subject::factory()->for($batch)->for($teacher, 'teacher');
        $older = $mine->create(['term' => 'spring', 'year' => 2025]);
        $newer = $mine->create(['term' => 'fall', 'year' => 2026]);
        $archived = $mine->archived()->create();
        Subject::factory()->for($batch)->archived()->create();
        Subject::factory()->for($batch)->create(['term' => 'summer', 'year' => 2024]);
        $this->actingAs($teacher);

        $this->get(route('teacher.batches.show', $batch))->assertInertia(fn ($page) => $page
            ->where('batch.subjects_count', 2)
            ->has('semesters', 2)
            ->where('semester', 'fall-2026')
            ->has('subjects', 1)
            ->where('subjects.0.id', $newer->id));
        $this->get(route('teacher.batches.show', [$batch, 'semester' => 'spring-2025']))
            ->assertInertia(fn ($page) => $page->has('subjects', 1)->where('subjects.0.id', $older->id));
        $this->get(route('teacher.batches.archived-subjects', $batch))->assertInertia(fn ($page) => $page
            ->component('teacher/batches/archived-subjects')
            ->has('subjects', 1)
            ->where('subjects.0.id', $archived->id));
    }

    public function test_a_teacher_cannot_open_the_archive_of_an_unrelated_batch(): void
    {
        $this->actingAs(User::factory()->teacher()->create())
            ->get(route('teacher.batches.archived-subjects', Batch::factory()->create()))
            ->assertForbidden();
    }

    #[DataProvider('staff')]
    public function test_an_empty_batch_can_be_deleted_by_its_creator(string $role): void
    {
        $user = User::factory()->{$role}()->create();
        $batch = Batch::factory()->for($user, 'creator')->create();

        $this->actingAs($user)->delete(route("{$role}.batches.destroy", $batch))
            ->assertRedirect(route("{$role}.batches.index"));

        $this->assertModelMissing($batch);
    }

    public function test_a_teacher_cannot_delete_an_own_batch_with_students_or_any_subject(): void
    {
        $teacher = User::factory()->teacher()->create();
        [$withStudent, $withArchived, $withOthers] = Batch::factory()->for($teacher, 'creator')->count(3)->create();
        User::factory()->for($withStudent)->create();
        Subject::factory()->for($withArchived)->for($teacher, 'teacher')->archived()->create();
        Subject::factory()->for($withOthers)->create();

        foreach ([$withStudent, $withArchived, $withOthers] as $batch) {
            $this->actingAs($teacher)->get(route('teacher.batches.show', $batch))
                ->assertInertia(fn ($page) => $page->where('canDelete', false));
            $this->delete(route('teacher.batches.destroy', $batch))->assertForbidden();
            $this->assertModelExists($batch);
        }
    }

    public function test_a_teacher_cannot_delete_a_batch_created_by_someone_else(): void
    {
        $this->actingAs(User::factory()->teacher()->create())
            ->delete(route('teacher.batches.destroy', Batch::factory()->create()))
            ->assertForbidden();
    }

    public function test_students_cannot_reach_batches(): void
    {
        $student = User::factory()->student()->create();
        $this->actingAs($student);

        $this->get(route('teacher.batches.show', $student->batch_id))->assertForbidden();
        $this->post(route('teacher.batches.store'), ['number' => '70'])->assertForbidden();
        $this->get(route('admin.batches.index'))->assertForbidden();
    }

    /** @return array<string, array{string}> */
    public static function staff(): array
    {
        return ['admin' => ['admin'], 'teacher' => ['teacher']];
    }
}

<?php

namespace Tests\Feature\Admin;

use App\Models\Batch;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class EditUserTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::factory()->admin()->create();
        $this->actingAs($this->admin);
    }

    public function test_the_admin_corrects_a_student(): void
    {
        $student = User::factory()->student()->create(['email' => 'old@example.com']);
        $batch = Batch::factory()->create();

        $this->patch(route('admin.users.update', $student), [
            'name' => 'MD Abdur Razzak',
            'email' => '',
            'university_id' => '202331067055',
            'batch_id' => $batch->id,
        ])->assertSessionHas('success');

        $student->refresh();
        $this->assertSame('MD Abdur Razzak', $student->name);
        $this->assertNull($student->email);
        $this->assertSame('202331067055', $student->university_id);
        $this->assertSame($batch->id, $student->batch_id);
    }

    public function test_the_admin_corrects_a_teacher(): void
    {
        $teacher = User::factory()->teacher()->create();

        $this->patch(route('admin.users.update', $teacher), [
            'name' => 'Md. Rifat-Uz-Zaman',
            'email' => 'rifat@example.com',
            'university_id' => 'T-2001',
            'designation' => 'Senior Lecturer',
        ])->assertSessionHas('success');

        $teacher->refresh();
        $this->assertSame('T-2001', $teacher->university_id);
        $this->assertSame('Senior Lecturer', $teacher->designation);
    }

    public function test_a_teacher_is_never_put_in_a_batch(): void
    {
        $teacher = User::factory()->teacher()->create();

        $this->patch(route('admin.users.update', $teacher), [
            'name' => $teacher->name,
            'email' => $teacher->email,
            'university_id' => $teacher->university_id,
            'designation' => $teacher->designation,
            'batch_id' => Batch::factory()->create()->id,
        ])->assertSessionHasNoErrors();

        $this->assertNull($teacher->refresh()->batch_id);
    }

    public function test_a_default_password_follows_the_corrected_id(): void
    {
        $student = User::factory()->student()->mustChangePassword()->create(['university_id' => '2023100099']);

        $this->patch(route('admin.users.update', $student), $this->studentPayload($student, '2023100001'));

        $student->refresh();
        $this->assertTrue(Hash::check('2023100001', $student->password));
        $this->assertTrue($student->must_change_password);
    }

    public function test_a_password_the_user_chose_is_kept(): void
    {
        $student = User::factory()->student()->create(['password' => 'my-own-password']);

        $this->patch(route('admin.users.update', $student), $this->studentPayload($student, '2023100001'));

        $this->assertTrue(Hash::check('my-own-password', $student->refresh()->password));
    }

    public function test_the_own_id_and_email_can_be_saved_again(): void
    {
        $student = User::factory()->student()->create();

        $this->patch(route('admin.users.update', $student), [
            ...$this->studentPayload($student, $student->university_id),
            'email' => $student->email,
        ])->assertSessionHasNoErrors();
    }

    public function test_the_fields_follow_the_role(): void
    {
        $teacher = User::factory()->teacher()->create();
        $student = User::factory()->student()->create();
        $taken = User::factory()->student()->create();

        $this->patch(route('admin.users.update', $teacher), ['name' => 'X', 'university_id' => 'T-1'])
            ->assertSessionHasErrors(['email', 'designation']);
        $this->patch(route('admin.users.update', $student), [
            'name' => 'X',
            'university_id' => $taken->university_id,
            'email' => $taken->email,
        ])->assertSessionHasErrors(['university_id', 'email', 'batch_id']);
        $this->patch(route('admin.users.update', $student), $this->studentPayload($student, 'not@an-id'))
            ->assertSessionHasErrors('university_id');
    }

    public function test_admin_accounts_cannot_be_edited(): void
    {
        $other = User::factory()->admin()->create();

        $this->patch(route('admin.users.update', $other), ['name' => 'X'])->assertForbidden();
        $this->patch(route('admin.users.update', $this->admin), ['name' => 'X'])->assertForbidden();
    }

    public function test_other_roles_cannot_edit_accounts(): void
    {
        $student = User::factory()->student()->create();

        foreach ([User::factory()->teacher()->create(), $student] as $user) {
            $this->actingAs($user)
                ->patch(route('admin.users.update', $student), $this->studentPayload($student, '2023100001'))
                ->assertForbidden();
        }
    }

    public function test_the_list_offers_editing_for_teachers_and_students_only(): void
    {
        User::factory()->student()->create();

        $this->get(route('admin.users.index', ['role' => 'admin']))
            ->assertInertia(fn ($page) => $page->where('users.data.0.can.update', false));
        $this->get(route('admin.users.index', ['role' => 'teacher']))
            ->assertInertia(fn ($page) => $page->where('users.data.0.can.update', true));
        $this->get(route('admin.users.index', ['role' => 'student']))
            ->assertInertia(fn ($page) => $page->where('users.data.0.can.update', true));
    }

    /** @return array<string, mixed> */
    private function studentPayload(User $student, string $universityId): array
    {
        return [
            'name' => $student->name,
            'university_id' => $universityId,
            'batch_id' => $student->batch_id,
        ];
    }
}

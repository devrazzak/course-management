<?php

namespace Tests\Feature\Admin;

use App\Enums\UserStatus;
use App\Models\Batch;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ManageUserTest extends TestCase
{
    use RefreshDatabase;

    private User $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $this->admin = User::factory()->admin()->create();
        $this->actingAs($this->admin);
    }

    #[DataProvider('statusChanges')]
    public function test_status_changes(string $action, UserStatus $from, UserStatus $to): void
    {
        $teacher = User::factory()->teacher()->status($from)->create();

        $this->patch(route("admin.users.{$action}", $teacher))->assertSessionHas('success');

        $this->assertSame($to, $teacher->refresh()->status);
    }

    /** @return array<string, array{string, UserStatus, UserStatus}> */
    public static function statusChanges(): array
    {
        return [
            'approve' => ['approve', UserStatus::Pending, UserStatus::Active],
            'disable' => ['disable', UserStatus::Active, UserStatus::Disabled],
            'enable' => ['enable', UserStatus::Disabled, UserStatus::Active],
        ];
    }

    #[DataProvider('forbiddenStatusChanges')]
    public function test_a_status_change_from_the_wrong_status_is_forbidden(string $action, UserStatus $from): void
    {
        $teacher = User::factory()->teacher()->status($from)->create();

        $this->patch(route("admin.users.{$action}", $teacher))->assertForbidden();

        $this->assertSame($from, $teacher->refresh()->status);
    }

    /** @return array<string, array{string, UserStatus}> */
    public static function forbiddenStatusChanges(): array
    {
        return [
            'approve a rejected teacher' => ['approve', UserStatus::Rejected],
            'reject an active teacher' => ['reject', UserStatus::Active],
            'enable a pending teacher' => ['enable', UserStatus::Pending],
            'disable a pending teacher' => ['disable', UserStatus::Pending],
        ];
    }

    public function test_rejecting_a_teacher_saves_the_reason(): void
    {
        $teacher = User::factory()->teacher()->status(UserStatus::Pending)->create();

        $this->patch(route('admin.users.reject', $teacher), ['reject_reason' => 'Unknown ID.'])
            ->assertSessionHas('success');

        $teacher->refresh();
        $this->assertSame(UserStatus::Rejected, $teacher->status);
        $this->assertSame('Unknown ID.', $teacher->reject_reason);
        $this->get(route('admin.users.index', ['status' => 'rejected']))
            ->assertInertia(fn ($page) => $page->where('users.data.0.reject_reason', 'Unknown ID.'));
    }

    public function test_rejecting_needs_a_reason_of_at_most_255_characters(): void
    {
        $teacher = User::factory()->teacher()->status(UserStatus::Pending)->create();

        foreach (['', str_repeat('a', 256)] as $reason) {
            $this->patch(route('admin.users.reject', $teacher), ['reject_reason' => $reason])
                ->assertSessionHasErrors('reject_reason');
        }

        $this->assertSame(UserStatus::Pending, $teacher->refresh()->status);
    }

    public function test_the_reject_reason_is_not_shown_at_login(): void
    {
        $teacher = User::factory()->teacher()->status(UserStatus::Rejected)->create(['reject_reason' => 'Secret']);
        auth()->logout();

        $this->post(route('login.store'), ['login' => $teacher->email, 'password' => 'password'])
            ->assertSessionHasErrors(['login' => 'Your account is not active.']);
    }

    public function test_the_password_is_reset_to_the_university_id(): void
    {
        $student = User::factory()->student()->create();

        $this->patch(route('admin.users.reset-password', $student))->assertSessionHas('success');

        $student->refresh();
        $this->assertTrue(Hash::check($student->university_id, $student->password));
        $this->assertTrue($student->must_change_password);
    }

    public function test_admin_accounts_cannot_be_disabled_or_reset(): void
    {
        $this->patch(route('admin.users.disable', $this->admin))->assertForbidden();
        $this->patch(route('admin.users.reset-password', $this->admin))->assertForbidden();
    }

    public function test_the_batch_of_a_student_can_be_changed(): void
    {
        $student = User::factory()->student()->create();
        $batch = Batch::factory()->create();

        $this->patch(route('admin.users.batch.update', $student), ['batch_id' => $batch->id])
            ->assertSessionHas('success');

        $this->assertSame($batch->id, $student->refresh()->batch_id);
    }

    public function test_a_teacher_cannot_be_put_in_a_batch(): void
    {
        $teacher = User::factory()->teacher()->create();

        $this->patch(route('admin.users.batch.update', $teacher), ['batch_id' => Batch::factory()->create()->id])
            ->assertForbidden();
    }

    public function test_other_roles_cannot_manage_users(): void
    {
        $student = User::factory()->student()->create();

        foreach ([User::factory()->teacher()->create(), $student] as $user) {
            $this->actingAs($user);

            $this->get(route('admin.users.index'))->assertForbidden();
            $this->get('/admin/teachers/create')->assertForbidden();
            $this->post(route('admin.students.store'))->assertForbidden();
            $this->patch(route('admin.users.disable', $student))->assertForbidden();
            $this->delete(route('admin.users.destroy', $student))->assertForbidden();
            $this->patch(route('admin.users.reset-password', $student))->assertForbidden();
        }
    }

    public function test_the_old_form_pages_redirect_to_the_users_page(): void
    {
        $this->actingAs(User::factory()->admin()->create());

        foreach (['teachers/create', 'students/create', 'students/import'] as $oldPage) {
            $this->get("/admin/{$oldPage}")->assertRedirect(route('admin.users.index'));
        }
    }

    public function test_a_user_without_history_can_be_deleted(): void
    {
        $teacher = User::factory()->teacher()->status(UserStatus::Pending)->create();
        $student = User::factory()->student()->create();

        foreach ([$teacher, $student] as $user) {
            $this->delete(route('admin.users.destroy', $user))->assertSessionHas('success');

            $this->assertModelMissing($user);
        }
    }

    public function test_a_user_with_history_cannot_be_deleted(): void
    {
        $student = Submission::factory()->create()->student;
        $teacher = Subject::factory()->create()->teacher;
        $creator = User::factory()->teacher()->has(Batch::factory(), 'createdBatches')->create();

        foreach ([$student, $teacher, $creator] as $user) {
            $this->delete(route('admin.users.destroy', $user))->assertForbidden();

            $this->assertModelExists($user);
        }
    }

    public function test_the_user_list_says_who_can_be_deleted(): void
    {
        $student = User::factory()->for(Batch::factory()->for($this->admin, 'creator'))->create();
        $teacher = Subject::factory()->create()->teacher;

        foreach ([[$student, true], [$teacher, false], [$this->admin, false]] as [$user, $canDelete]) {
            $this->get(route('admin.users.index', ['search' => $user->email]))
                ->assertInertia(fn ($page) => $page->where('users.data.0.can.delete', $canDelete));
        }
    }

    public function test_an_admin_account_cannot_be_deleted(): void
    {
        $this->delete(route('admin.users.destroy', User::factory()->admin()->create()))->assertForbidden();
        $this->delete(route('admin.users.destroy', $this->admin))->assertForbidden();
    }
}

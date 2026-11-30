<?php

namespace Tests\Feature\Auth;

use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class LoginTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_login_page_is_shown(): void
    {
        $this->get(route('login'))->assertInertia(fn ($page) => $page->component('auth/login'));
    }

    public function test_a_user_can_log_in_with_email(): void
    {
        $user = User::factory()->student()->create();

        $this->post(route('login.store'), ['login' => $user->email, 'password' => 'password'])
            ->assertRedirect(route('home'));

        $this->assertAuthenticatedAs($user);
    }

    public function test_a_user_can_log_in_with_university_id(): void
    {
        $user = User::factory()->teacher()->create();

        $this->post(route('login.store'), ['login' => $user->university_id, 'password' => 'password']);

        $this->assertAuthenticatedAs($user);
    }

    public function test_a_student_without_an_email_logs_in_with_university_id(): void
    {
        $student = User::factory()->student()->create(['email' => null]);
        User::factory()->student()->create(['email' => null]);

        $this->post(route('login.store'), ['login' => $student->university_id, 'password' => 'password']);

        $this->assertAuthenticatedAs($student);
    }

    public function test_an_empty_login_never_matches_a_user_without_an_email(): void
    {
        User::factory()->student()->create(['email' => null]);

        $this->post(route('login.store'), ['login' => '', 'password' => 'password'])->assertSessionHasErrors('login');

        $this->assertGuest();
    }

    public function test_a_wrong_password_is_rejected(): void
    {
        $user = User::factory()->student()->create();

        $this->post(route('login.store'), ['login' => $user->email, 'password' => 'wrong'])
            ->assertSessionHasErrors(['login' => 'These credentials do not match our records.']);

        $this->assertGuest();
    }

    #[DataProvider('inactiveStatuses')]
    public function test_only_active_users_can_log_in(UserStatus $status, string $message): void
    {
        $user = User::factory()->teacher()->status($status)->create();

        $this->post(route('login.store'), ['login' => $user->email, 'password' => 'password'])
            ->assertSessionHasErrors(['login' => $message]);

        $this->assertGuest();
    }

    /** @return array<string, array{UserStatus, string}> */
    public static function inactiveStatuses(): array
    {
        return [
            'pending' => [UserStatus::Pending, 'Your account is waiting for admin approval.'],
            'rejected' => [UserStatus::Rejected, 'Your account is not active.'],
            'disabled' => [UserStatus::Disabled, 'Your account is not active.'],
        ];
    }

    public function test_login_attempts_are_limited(): void
    {
        $user = User::factory()->student()->create();

        foreach (range(1, 10) as $attempt) {
            $this->post(route('login.store'), ['login' => $user->email, 'password' => 'wrong']);
        }

        $this->post(route('login.store'), ['login' => $user->email, 'password' => 'password'])
            ->assertSessionHasErrors(['login' => 'Too many login attempts. Try again in a minute.']);

        $this->assertGuest();
    }

    public function test_a_user_can_log_out(): void
    {
        $this->actingAs(User::factory()->student()->create())
            ->post(route('logout'))
            ->assertRedirect(route('login'));

        $this->assertGuest();
    }

    public function test_a_user_disabled_while_logged_in_loses_access(): void
    {
        $user = User::factory()->student()->create();
        $this->actingAs($user);
        $user->update(['status' => UserStatus::Disabled]);

        $this->get(route('home'))->assertRedirect(route('login'));

        $this->assertGuest();
    }

    public function test_guests_are_sent_to_the_login_page(): void
    {
        $this->get(route('home'))->assertRedirect(route('login'));
    }
}

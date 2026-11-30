<?php

namespace Tests\Feature\Auth;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegisterTeacherTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_teacher_registers_as_pending(): void
    {
        $this->post(route('register.store'), $this->payload())->assertRedirect(route('login'));

        $teacher = User::query()->firstWhere('email', 'new.teacher@course.test');
        $this->assertSame(UserRole::Teacher, $teacher->role);
        $this->assertSame(UserStatus::Pending, $teacher->status);
        $this->assertFalse($teacher->must_change_password);
        $this->assertGuest();
    }

    public function test_the_role_and_status_cannot_be_chosen(): void
    {
        $this->post(route('register.store'), [...$this->payload(), 'role' => 'admin', 'status' => 'active']);

        $this->assertDatabaseHas('users', [
            'email' => 'new.teacher@course.test',
            'role' => 'teacher',
            'status' => 'pending',
        ]);
    }

    public function test_email_and_university_id_must_be_unique(): void
    {
        User::factory()->create(['email' => 'new.teacher@course.test', 'university_id' => 'T-2001']);

        $this->post(route('register.store'), $this->payload())
            ->assertSessionHasErrors(['email', 'university_id']);
    }

    public function test_the_email_is_required(): void
    {
        $this->post(route('register.store'), [...$this->payload(), 'email' => ''])->assertSessionHasErrors('email');
    }

    public function test_the_password_rules_apply(): void
    {
        $register = fn (string $password) => $this->post(route('register.store'), [
            ...$this->payload(),
            'university_id' => 'T-2001-LONG',
            'password' => $password,
            'password_confirmation' => $password,
        ]);

        $register('T-2001-LONG')->assertSessionHasErrors('password');
        $register(str_repeat('a', 73))->assertSessionHasErrors('password');
    }

    /** @return array<string, string> */
    private function payload(): array
    {
        return [
            'name' => 'New Teacher',
            'email' => 'new.teacher@course.test',
            'university_id' => 'T-2001',
            'designation' => 'Lecturer',
            'password' => 'new-password',
            'password_confirmation' => 'new-password',
        ];
    }
}

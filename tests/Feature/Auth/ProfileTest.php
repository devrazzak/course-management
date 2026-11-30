<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ProfileTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_user_can_update_their_name_and_email_only(): void
    {
        $user = User::factory()->student()->create();
        $universityId = $user->university_id;

        $this->actingAs($user)
            ->put(route('profile.update'), [
                'name' => 'New Name',
                'email' => 'new@course.test',
                'role' => 'admin',
                'university_id' => 'CHANGED',
            ])
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('users', [
            'id' => $user->id,
            'name' => 'New Name',
            'email' => 'new@course.test',
            'role' => 'student',
            'university_id' => $universityId,
        ]);
    }

    public function test_the_email_of_another_user_is_rejected(): void
    {
        $other = User::factory()->create();

        $this->actingAs(User::factory()->student()->create())
            ->put(route('profile.update'), ['name' => 'Name', 'email' => $other->email])
            ->assertSessionHasErrors('email');
    }

    public function test_a_student_can_remove_their_email(): void
    {
        User::factory()->student()->create(['email' => null]);
        $student = User::factory()->student()->create();

        $this->actingAs($student)->put(route('profile.update'), ['name' => 'Name', 'email' => ''])
            ->assertSessionHasNoErrors();

        $this->assertNull($student->refresh()->email);
        $this->get(route('profile.edit'))->assertInertia(fn ($page) => $page->where('profile.email', null));
    }

    public function test_the_email_of_an_admin_and_a_teacher_stays_required(): void
    {
        foreach (['admin', 'teacher'] as $role) {
            $this->actingAs(User::factory()->{$role}()->create())
                ->put(route('profile.update'), ['name' => 'Name', 'email' => ''])
                ->assertSessionHasErrors('email');
        }
    }

    public function test_changing_the_password_needs_the_current_one(): void
    {
        $user = User::factory()->student()->create();
        $new = ['password' => 'new-password', 'password_confirmation' => 'new-password'];
        $this->actingAs($user);

        $this->put(route('profile.password.update'), ['current_password' => 'wrong', ...$new])
            ->assertSessionHasErrors('current_password');
        $this->assertTrue(Hash::check('password', $user->refresh()->password));

        $this->put(route('profile.password.update'), ['current_password' => 'password', ...$new])
            ->assertSessionHasNoErrors();
        $this->assertTrue(Hash::check('new-password', $user->refresh()->password));
    }

    public function test_the_university_id_cannot_become_the_password(): void
    {
        $user = User::factory()->student()->create();

        $this->actingAs($user)->put(route('profile.password.update'), [
            'current_password' => 'password',
            'password' => $user->university_id,
            'password_confirmation' => $user->university_id,
        ])->assertSessionHasErrors('password');
    }

    public function test_a_new_password_has_8_to_72_characters(): void
    {
        $this->actingAs(User::factory()->admin()->create());
        $change = fn (int $length) => $this->put(route('profile.password.update'), [
            'current_password' => 'password',
            'password' => str_repeat('a', $length),
            'password_confirmation' => str_repeat('a', $length),
        ]);

        $change(7)->assertSessionHasErrors('password');
        $change(73)->assertSessionHasErrors('password');
        $change(72)->assertSessionHasNoErrors();
    }
}

<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ChangePasswordTest extends TestCase
{
    use RefreshDatabase;

    public function test_every_page_redirects_until_the_default_password_is_changed(): void
    {
        $this->actingAs(User::factory()->student()->mustChangePassword()->create());

        $this->get(route('home'))->assertRedirect(route('change-password.edit'));
        $this->get(route('student.dashboard'))->assertRedirect(route('change-password.edit'));
        $this->get(route('change-password.edit'))
            ->assertInertia(fn ($page) => $page->component('auth/change-password'));
    }

    public function test_saving_a_new_password_gives_access(): void
    {
        $user = User::factory()->student()->mustChangePassword()->create();

        $this->actingAs($user)
            ->put(route('change-password.update'), [
                'password' => 'new-password',
                'password_confirmation' => 'new-password',
            ])
            ->assertRedirect(route('home'));

        $this->followRedirects($this->get(route('home')))
            ->assertInertia(fn ($page) => $page->where('flash.success', 'Password changed.'));

        $user->refresh();
        $this->assertFalse($user->must_change_password);
        $this->assertTrue(Hash::check('new-password', $user->password));
    }

    public function test_the_university_id_cannot_stay_the_password(): void
    {
        $user = User::factory()->student()->mustChangePassword()->create();

        $this->actingAs($user)
            ->put(route('change-password.update'), [
                'password' => $user->university_id,
                'password_confirmation' => $user->university_id,
            ])
            ->assertSessionHasErrors('password');

        $this->assertTrue($user->refresh()->must_change_password);
    }

    public function test_the_page_is_only_for_default_passwords(): void
    {
        $this->actingAs(User::factory()->student()->create());

        $this->get(route('change-password.edit'))->assertRedirect(route('home'));
        $this->put(route('change-password.update'), [
            'password' => 'new-password',
            'password_confirmation' => 'new-password',
        ])->assertForbidden();
    }
}

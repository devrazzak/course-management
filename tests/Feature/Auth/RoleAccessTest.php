<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class RoleAccessTest extends TestCase
{
    use RefreshDatabase;

    #[DataProvider('roles')]
    public function test_a_user_only_reaches_the_pages_of_their_role(string $role): void
    {
        $this->actingAs(User::factory()->{$role}()->create());

        $this->get(route('home'))->assertRedirect(route("{$role}.dashboard"));

        foreach (['admin', 'teacher', 'student'] as $area) {
            $this->get(route("{$area}.dashboard"))->assertStatus($area === $role ? 200 : 403);
        }
    }

    /** @return array<string, array{string}> */
    public static function roles(): array
    {
        return ['admin' => ['admin'], 'teacher' => ['teacher'], 'student' => ['student']];
    }

    public function test_only_the_needed_user_fields_are_shared(): void
    {
        $user = User::factory()->student()->create();

        $this->actingAs($user)->get(route('student.dashboard'))
            ->assertInertia(fn ($page) => $page->where('auth.user', [
                'id' => $user->id,
                'name' => $user->name,
                'role' => 'student',
                'university_id' => $user->university_id,
                'avatar_url' => null,
            ]));
    }

    public function test_errors_show_the_error_page(): void
    {
        $this->actingAs(User::factory()->student()->create());

        $this->get(route('admin.dashboard'))
            ->assertForbidden()
            ->assertInertia(fn ($page) => $page->component('error')->where('status', 403));
        $this->get('/missing-page')->assertNotFound();
    }
}

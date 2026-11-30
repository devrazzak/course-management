<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Batch;
use App\Models\Lecture;
use App\Models\Submission;
use App\Models\User;
use Database\Seeders\AdminSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Tests\TestCase;

class DatabaseSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_creates_the_admin_and_demo_data(): void
    {
        Storage::fake('local');
        config(['course.admin' => ['email' => 'boss@course.test', 'password' => 'secret-pass']]);

        $this->seed();

        $admin = User::query()->firstWhere('role', UserRole::Admin);
        $this->assertSame('boss@course.test', $admin->email);
        $this->assertTrue(Hash::check('secret-pass', $admin->password));
        $this->assertTrue(Batch::query()->whereHas('students')->whereHas('subjects')->exists());

        foreach (Lecture::query()->pluck('file_path')->concat(Submission::query()->pluck('file_path')) as $path) {
            Storage::disk('local')->assertExists($path);
        }
    }

    public function test_the_admin_seeder_needs_an_email(): void
    {
        config(['course.admin.email' => null]);

        $this->expectException(RuntimeException::class);

        $this->seed(AdminSeeder::class);
    }

    public function test_the_demo_accounts_can_log_in(): void
    {
        Storage::fake('local');
        $this->seed();

        foreach (['teacher@course.test', 'student@course.test'] as $email) {
            $this->post(route('login.store'), ['login' => $email, 'password' => 'password'])
                ->assertRedirect(route('home'));
            $this->post(route('logout'));
        }
    }
}

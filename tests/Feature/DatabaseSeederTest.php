<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Batch;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class DatabaseSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_creates_the_admin_and_demo_data(): void
    {
        config(['course.admin' => ['email' => 'boss@course.test', 'password' => 'secret-pass']]);

        $this->seed();

        $admin = User::query()->firstWhere('role', UserRole::Admin);
        $this->assertSame('boss@course.test', $admin->email);
        $this->assertTrue(Hash::check('secret-pass', $admin->password));
        $this->assertSame(1, Batch::query()->whereHas('students')->whereHas('subjects')->count());
    }
}

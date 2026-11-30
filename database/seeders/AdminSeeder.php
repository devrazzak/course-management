<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $admin = config('course.admin');

        throw_if(
            blank($admin['email']) || blank($admin['password']),
            RuntimeException::class,
            'Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first.',
        );

        User::query()->firstOrCreate(['email' => $admin['email']], [
            'name' => 'Administrator',
            'password' => $admin['password'],
            'role' => UserRole::Admin,
            'status' => UserStatus::Active,
        ]);
    }
}

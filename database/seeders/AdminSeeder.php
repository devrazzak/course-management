<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Database\Seeder;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->firstOrCreate(['email' => config('course.admin.email')], [
            'name' => 'Administrator',
            'password' => config('course.admin.password'),
            'role' => UserRole::Admin,
            'status' => UserStatus::Active,
        ]);
    }
}

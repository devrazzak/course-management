<?php

namespace Database\Factories;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\Batch;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<User>
 */
class UserFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'password' => 'password',
            // Set, so a factory user has the attribute that every loaded user has
            'avatar_path' => null,
            'role' => UserRole::Student,
            'university_id' => fake()->unique()->numerify('2023######'),
            'status' => UserStatus::Active,
            'must_change_password' => false,
        ];
    }

    public function admin(): static
    {
        return $this->state(['role' => UserRole::Admin, 'university_id' => null]);
    }

    public function teacher(): static
    {
        return $this->state(fn (): array => [
            'role' => UserRole::Teacher,
            'university_id' => fake()->unique()->numerify('T-####'),
            'designation' => 'Lecturer',
        ]);
    }

    public function student(): static
    {
        return $this->state(['role' => UserRole::Student, 'batch_id' => Batch::factory()]);
    }

    public function status(UserStatus $status): static
    {
        return $this->state(['status' => $status]);
    }

    public function mustChangePassword(): static
    {
        return $this->state(['must_change_password' => true]);
    }
}

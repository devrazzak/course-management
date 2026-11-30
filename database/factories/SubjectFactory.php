<?php

namespace Database\Factories;

use App\Enums\Term;
use App\Models\Batch;
use App\Models\Subject;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Subject>
 */
class SubjectFactory extends Factory
{
    public function definition(): array
    {
        return [
            'batch_id' => Batch::factory(),
            'teacher_id' => User::factory()->teacher(),
            'code' => fake()->unique()->numerify('CSE-####'),
            'title' => fake()->words(3, true),
            'term' => Term::Fall,
            'year' => 2026,
            'is_archived' => false,
        ];
    }

    public function archived(): static
    {
        return $this->state(['is_archived' => true]);
    }
}

<?php

namespace Database\Factories;

use App\Models\Batch;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Batch>
 */
class BatchFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => 'Batch-'.fake()->unique()->numberBetween(1000, 9999),
            'created_by' => User::factory()->teacher(),
        ];
    }
}

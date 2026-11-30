<?php

namespace Database\Factories;

use App\Enums\Exam;
use App\Models\Assignment;
use App\Models\Subject;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Assignment>
 */
class AssignmentFactory extends Factory
{
    public function definition(): array
    {
        return [
            'subject_id' => Subject::factory(),
            'exam' => Exam::Midterm,
            'title' => fake()->sentence(3),
            'description' => fake()->paragraph(),
            'due_at' => now()->addWeek(),
            'total_marks' => 20,
            'allow_late' => false,
        ];
    }

    public function overdue(): static
    {
        return $this->state(['due_at' => now()->subDay()]);
    }

    public function allowLate(): static
    {
        return $this->state(['allow_late' => true]);
    }
}

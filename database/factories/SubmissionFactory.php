<?php

namespace Database\Factories;

use App\Models\Assignment;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Submission>
 */
class SubmissionFactory extends Factory
{
    public function definition(): array
    {
        return [
            'assignment_id' => Assignment::factory(),
            'student_id' => User::factory()->student(),
            'file_path' => 'submissions/1/submission.pdf',
            'submitted_at' => now(),
        ];
    }

    public function graded(): static
    {
        return $this->state(['marks' => 15, 'feedback' => 'Good work.', 'graded_at' => now()]);
    }
}

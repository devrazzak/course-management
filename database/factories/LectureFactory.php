<?php

namespace Database\Factories;

use App\Enums\Exam;
use App\Models\Lecture;
use App\Models\Subject;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Lecture>
 */
class LectureFactory extends Factory
{
    public function definition(): array
    {
        return [
            'subject_id' => Subject::factory(),
            'exam' => Exam::Midterm,
            'lecture_no' => fake()->unique()->numberBetween(1, 999),
            'title' => fake()->sentence(3),
            'description' => fake()->sentence(),
            'file_path' => 'lectures/1/lecture.pdf',
        ];
    }
}

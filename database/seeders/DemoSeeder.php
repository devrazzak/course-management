<?php

namespace Database\Seeders;

use App\Models\Batch;
use App\Models\Subject;
use App\Models\User;
use Illuminate\Database\Seeder;

class DemoSeeder extends Seeder
{
    public function run(): void
    {
        $teacher = User::factory()->teacher()->create([
            'name' => 'Demo Teacher',
            'email' => 'teacher@course.test',
            'university_id' => 'T-1001',
        ]);

        $batch = Batch::factory()->for($teacher, 'creator')->create(['name' => 'Batch-67']);

        User::factory()->for($batch)->create([
            'name' => 'Demo Student',
            'email' => 'student@course.test',
            'university_id' => '2023100001',
        ]);

        // Extra students still have the default password (their university ID)
        User::factory()->count(5)->for($batch)->mustChangePassword()->sequence(
            fn ($sequence) => [
                'university_id' => $id = '202310000'.($sequence->index + 2),
                'password' => $id,
                'email' => "student{$id}@course.test",
            ],
        )->create();

        Subject::factory()->for($batch)->for($teacher, 'teacher')->create([
            'code' => 'CSE-4205',
            'title' => 'Software Engineering',
        ]);
    }
}

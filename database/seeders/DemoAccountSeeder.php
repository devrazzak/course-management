<?php

namespace Database\Seeders;

use App\Enums\UserStatus;
use App\Models\Batch;
use App\Models\User;
use Illuminate\Database\Seeder;

class DemoAccountSeeder extends Seeder
{
    private const STUDENTS = [
        'Batch-67' => [
            '2023100001' => 'Nusrat Jahan',
            '2023100002' => 'Tanvir Hasan',
            '2023100003' => 'Sadia Islam',
            '2023100004' => 'Mehedi Hasan',
            '2023100005' => 'Farhana Akter',
            '2023100006' => 'Rakib Hossain',
        ],
        'Batch-68' => [
            '2024100001' => 'Sumaiya Rahman',
            '2024100002' => 'Imran Khan',
            '2024100003' => 'Jannatul Ferdous',
        ],
    ];

    public function run(): void
    {
        $teacher = $this->teacher('Dr. Kamal Uddin', 'teacher@course.test', 'T-1001', 'Associate Professor');
        $this->teacher('Shirin Sultana', 'teacher2@course.test', 'T-1002', 'Lecturer');
        $this->teacher('Arif Mahmud', 'pending@course.test', 'T-1003', 'Lecturer', UserStatus::Pending);

        foreach (self::STUDENTS as $batchName => $students) {
            $batch = Batch::query()->create(['name' => $batchName, 'created_by' => $teacher->id]);

            foreach ($students as $universityId => $name) {
                $this->student($batch, $name, (string) $universityId);
            }
        }

        // Ready to log in with "password"; every other student still has the default password
        User::query()->firstWhere('university_id', '2023100001')->update([
            'email' => 'student@course.test',
            'password' => 'password',
            'must_change_password' => false,
        ]);
    }

    private function teacher(
        string $name,
        string $email,
        string $universityId,
        string $designation,
        UserStatus $status = UserStatus::Active,
    ): User {
        return User::factory()->teacher()->status($status)->create([
            'name' => $name,
            'email' => $email,
            'university_id' => $universityId,
            'designation' => $designation,
        ]);
    }

    private function student(Batch $batch, string $name, string $universityId): void
    {
        User::factory()->for($batch)->mustChangePassword()->create([
            'name' => $name,
            'email' => "{$universityId}@course.test",
            'university_id' => $universityId,
            'password' => $universityId,
        ]);
    }
}

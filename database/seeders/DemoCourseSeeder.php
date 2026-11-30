<?php

namespace Database\Seeders;

use App\Enums\Exam;
use App\Enums\Term;
use App\Models\Assignment;
use App\Models\Batch;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Carbon\CarbonInterface;
use Illuminate\Database\Seeder;

class DemoCourseSeeder extends Seeder
{
    public function run(): void
    {
        $batch = Batch::query()->firstWhere('name', 'Batch-67');
        $teacher = User::query()->firstWhere('email', 'teacher@course.test');
        $otherTeacher = User::query()->firstWhere('email', 'teacher2@course.test');

        $software = $this->subject($batch, $teacher, 'CSE-4205', 'Software Engineering', Term::Fall);
        $networks = $this->subject($batch, $otherTeacher, 'CSE-4207', 'Computer Networks', Term::Fall);
        $this->subject($batch, $teacher, 'CSE-4105', 'Database Systems', Term::Summer);
        $this->subject($batch, $teacher, 'CSE-4001', 'Discrete Mathematics', Term::Spring, isArchived: true);

        $this->lectures($software, ['Introduction', 'Process Models', 'Requirements Engineering', 'UML Diagrams']);
        $this->lectures($networks, ['The OSI Model', 'IP Addressing']);

        $this->gradedAssignment($software, $batch);
        $this->lateAssignment($software, $batch);
        $this->assignment($software, 'ER diagram of the course system', now()->addDays(7), 15, exam: Exam::Final);
        $this->assignment($networks, 'Subnetting exercise', now()->addDays(3), 10);
    }

    private function subject(
        Batch $batch,
        User $teacher,
        string $code,
        string $title,
        Term $term,
        bool $isArchived = false,
    ): Subject {
        return Subject::query()->create([
            'batch_id' => $batch->id,
            'teacher_id' => $teacher->id,
            'code' => $code,
            'title' => $title,
            'term' => $term,
            'year' => now()->year,
            'is_archived' => $isArchived,
        ]);
    }

    /** @param array<int, string> $titles */
    private function lectures(Subject $subject, array $titles): void
    {
        foreach ($titles as $index => $title) {
            $number = $index + 1;

            $subject->lectures()->create([
                'exam' => $number <= 2 ? Exam::Midterm : Exam::Final,
                'lecture_no' => $number,
                'title' => $title,
                'file_path' => DemoFile::create("lectures/{$subject->id}/demo-{$number}.pdf", "{$subject->code}: {$title}"),
            ]);
        }
    }

    private function assignment(
        Subject $subject,
        string $title,
        CarbonInterface $dueAt,
        int $totalMarks,
        bool $allowLate = false,
        Exam $exam = Exam::Midterm,
    ): Assignment {
        $assignment = $subject->assignments()->create([
            'exam' => $exam,
            'title' => $title,
            'description' => "Answer every question in your own words.\nSubmit one PDF file.",
            'due_at' => $dueAt->setTime(23, 59),
            'total_marks' => $totalMarks,
            'allow_late' => $allowLate,
        ]);
        $assignment->update([
            'attachment_path' => DemoFile::create("assignments/{$assignment->id}/demo.pdf", "Questions: {$title}"),
        ]);

        return $assignment;
    }

    private function gradedAssignment(Subject $subject, Batch $batch): void
    {
        $assignment = $this->assignment($subject, 'Compare two process models', now()->subDays(10), 20);

        foreach ($batch->students()->limit(4)->get() as $index => $student) {
            $this->submission($assignment, $student, now()->subDays(12))->update([
                'marks' => 18 - $index * 1.5,
                'feedback' => 'Clear structure. Add one real example for each model.',
                'graded_at' => now()->subDays(5),
            ]);
        }
    }

    /** One submission on time, one late, the others missing. */
    private function lateAssignment(Subject $subject, Batch $batch): void
    {
        $assignment = $this->assignment($subject, 'Use case diagram', now()->subDays(3), 10, allowLate: true);
        [$first, $second] = $batch->students()->limit(2)->get();

        $this->submission($assignment, $first, now()->subDays(4));
        $this->submission($assignment, $second, now()->subDay());
    }

    private function submission(Assignment $assignment, User $student, CarbonInterface $submittedAt): Submission
    {
        return $assignment->submissions()->create([
            'student_id' => $student->id,
            'file_path' => DemoFile::create(
                "submissions/{$assignment->id}/demo-{$student->id}.pdf",
                "{$student->name}: {$assignment->title}",
            ),
            'submitted_at' => $submittedAt,
        ]);
    }
}

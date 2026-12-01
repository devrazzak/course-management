<?php

namespace Tests\Feature\Student;

use App\Enums\Term;
use App\Models\Assignment;
use App\Models\Lecture;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class StudentSubjectTest extends TestCase
{
    use RefreshDatabase;

    private User $student;

    private Subject $subject;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('local');
        $this->student = User::factory()->student()->create();
        $this->subject = Subject::factory()->for($this->student->batch)->create(['code' => 'CSE-4205']);
        $this->actingAs($this->student);
    }

    public function test_the_list_shows_the_latest_semester_of_the_own_batch(): void
    {
        Subject::factory()->for($this->student->batch)->create(['term' => Term::Spring, 'year' => 2026]);
        Subject::factory()->for($this->student->batch)->archived()->create(['year' => 2027]);
        Subject::factory()->create(['year' => 2028]);

        $this->get(route('student.subjects.index'))->assertInertia(fn ($page) => $page
            ->component('student/subjects/index')
            ->where('semester', 'fall-2026')
            ->has('semesters', 2)
            ->has('subjects', 1)
            ->where('subjects.0.id', $this->subject->id)
            ->where('subjects.0.teacher_name', $this->subject->teacher->name));
    }

    public function test_the_subject_page_shows_lectures_and_assignments_with_status(): void
    {
        Lecture::factory()->for($this->subject)->count(2)->create();
        $due = fn (int $days): array => ['due_at' => now()->addDays($days)];
        $late = Assignment::factory()->for($this->subject)->allowLate()->create($due(-1));
        $graded = Assignment::factory()->for($this->subject)->create($due(2));
        $submitted = Assignment::factory()->for($this->subject)->create($due(3));
        Assignment::factory()->for($this->subject)->create($due(4));
        Submission::factory()->for($submitted)->for($this->student, 'student')->create();
        Submission::factory()->for($graded)->for($this->student, 'student')->graded()->create(['marks' => 15.5]);
        Submission::factory()->for($late)->for($this->student, 'student')->create();
        Submission::factory()->for($submitted)->graded()->create();

        $this->get(route('student.subjects.show', $this->subject))->assertInertia(fn ($page) => $page
            ->has('exams', 2)
            ->has('lectures', 2)
            ->where('lectures.0.exam', 'midterm')
            ->has('assignments', 4)
            ->where('assignments.0.exam', 'midterm')
            ->where('assignments.0.status', 'pending')
            ->where('assignments.1.status', 'submitted')
            ->where('assignments.1.marks', null)
            ->where('assignments.2.status', 'graded')
            ->where('assignments.2.marks', 15.5)
            ->where('assignments.3.status', 'late'));
    }

    public function test_files_of_the_own_batch_can_be_downloaded(): void
    {
        $path = UploadedFile::fake()->create('file.pdf', 10)->store('files', 'local');
        $lecture = Lecture::factory()->for($this->subject)->create([
            'lecture_no' => 1, 'title' => 'Intro', 'file_path' => $path,
        ]);
        $assignment = Assignment::factory()->for($this->subject)->create([
            'title' => 'Task', 'attachment_path' => $path,
        ]);

        $this->get(route('student.lectures.download', $lecture))->assertDownload('cse-4205-lecture-1-intro.pdf');
        $this->get(route('student.assignments.attachment', $assignment))->assertDownload('cse-4205-task.pdf');
        $this->assertShownAsPdf($this->get(route('student.lectures.view', $lecture)), 'cse-4205-lecture-1-intro.pdf');
        $this->assertShownAsPdf($this->get(route('student.assignments.attachment.view', $assignment)), 'cse-4205-task.pdf');
    }

    public function test_another_batch_is_forbidden(): void
    {
        $this->assertSubjectIsForbidden(Subject::factory()->create());
    }

    public function test_an_archived_subject_is_forbidden(): void
    {
        $this->assertSubjectIsForbidden(Subject::factory()->for($this->student->batch)->archived()->create());
    }

    public function test_other_roles_cannot_use_the_student_pages(): void
    {
        $this->actingAs($this->subject->teacher);

        $this->get(route('student.subjects.index'))->assertForbidden();
        $this->get(route('student.subjects.show', $this->subject))->assertForbidden();
    }

    private function assertSubjectIsForbidden(Subject $subject): void
    {
        $lecture = Lecture::factory()->for($subject)->create();
        $assignment = Assignment::factory()->for($subject)->create(['attachment_path' => 'assignments/1/a.pdf']);
        $submission = Submission::factory()->for($assignment)->for($this->student, 'student')->create();

        $this->get(route('student.subjects.show', $subject))->assertForbidden();
        $this->get(route('student.lectures.download', $lecture))->assertForbidden();
        $this->get(route('student.lectures.view', $lecture))->assertForbidden();
        $this->get(route('student.assignments.show', $assignment))->assertForbidden();
        $this->get(route('student.assignments.attachment', $assignment))->assertForbidden();
        $this->get(route('student.assignments.attachment.view', $assignment))->assertForbidden();
        $this->post(route('student.assignments.submission.store', $assignment), [
            'file' => UploadedFile::fake()->create('work.pdf', 10),
        ])->assertForbidden();
        $this->get(route('student.submissions.download', $submission))->assertForbidden();
        $this->get(route('student.submissions.view', $submission))->assertForbidden();
    }
}

<?php

namespace Tests\Feature\Dashboard;

use App\Enums\Term;
use App\Enums\UserStatus;
use App\Models\Assignment;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_admin_sees_totals_and_pending_teachers(): void
    {
        $pending = User::factory()->teacher()->status(UserStatus::Pending)->count(2)->create();
        User::factory()->status(UserStatus::Disabled)->create();
        $subject = Subject::factory()->create();
        $archived = Subject::factory()->archived()->create();

        // Each of the two subjects brings its own teacher and a batch with a creator
        $this->actingAs(User::factory()->admin()->create())
            ->get(route('admin.dashboard'))
            ->assertInertia(fn ($page) => $page
                ->component('admin/dashboard')
                ->where('stats', [
                    'pending_teachers' => 2,
                    'teachers' => 4,
                    'students' => 0,
                    'batches' => 2,
                    'disabled' => 1,
                ])
                ->has('teachers', 4)
                ->where('teachers', fn ($teachers) => $teachers->pluck('subjects_count', 'id')->get($subject->teacher_id) === 1
                    && $teachers->pluck('subjects_count', 'id')->get($archived->teacher_id) === 0)
                ->has('batches', 2)
                ->where('batches.1.id', $subject->batch_id)
                ->where('batches.1.subjects_count', 1)
                ->where('batches.1.students_count', 0)
                ->has('pendingTeachers', 2)
                ->where('pendingTeachers.0.id', $pending->last()->id)
                ->where('pendingTeachers.0.can.review', true));
    }

    public function test_a_teacher_sees_their_profile_and_only_their_own_work(): void
    {
        $subject = Subject::factory()->create();
        $open = Assignment::factory()->for($subject)->create();
        $closed = Assignment::factory()->for($subject)->overdue()->create();
        Submission::factory()->for($open)->count(2)->create();
        Submission::factory()->for($closed)->create();
        Submission::factory()->for($closed)->graded()->create();
        Submission::factory()->create();
        Subject::factory()->for($subject->teacher, 'teacher')->archived()->create();

        $this->actingAs($subject->teacher)->get(route('teacher.dashboard'))
            ->assertInertia(fn ($page) => $page
                ->where('teacher', [
                    'name' => $subject->teacher->name,
                    'email' => $subject->teacher->email,
                    'university_id' => $subject->teacher->university_id,
                    'designation' => $subject->teacher->designation,
                ])
                ->has('toGrade', 2)
                ->where('toGrade.0.id', $closed->id)
                ->where('toGrade.0.ungraded_count', 1)
                ->where('toGrade.0.subject_code', $subject->code)
                ->where('toGrade.1.ungraded_count', 2)
                ->has('subjects', 1)
                ->where('subjects.0.id', $subject->id));
    }

    public function test_a_student_sees_pending_assignments_and_submissions_of_their_batch(): void
    {
        $student = User::factory()->student()->create();
        $subject = Subject::factory()->for($student->batch)->create();
        $older = Assignment::factory()->for($subject)->create(['due_at' => now()->addDay()]);
        $newer = Assignment::factory()->for($subject)->create(['due_at' => now()->addDays(5)]);
        Assignment::factory()->for($subject)->overdue()->create();
        Assignment::factory()->create();
        Assignment::factory()->for(Subject::factory()->for($student->batch)->archived())->create();
        $graded = Assignment::factory()->for($subject)->count(2)->create();
        foreach ($graded as $assignment) {
            Submission::factory()->for($assignment)->for($student, 'student')->graded()->create(['marks' => 18]);
        }
        Submission::factory()->for($newer)->graded()->create();

        $this->actingAs($student)->get(route('student.dashboard'))
            ->assertInertia(fn ($page) => $page
                ->where('student', [
                    'name' => $student->name,
                    'email' => $student->email,
                    'university_id' => $student->university_id,
                    'batch_name' => $student->batch->name,
                ])
                ->has('pending', 2)
                ->where('pending.0.id', $newer->id)
                ->where('pending.1.id', $older->id)
                ->where('pending.0.subject_code', $subject->code)
                ->has('recentSubmissions', 2)
                ->has('subjects', 1)
                ->where('subjects.0.id', $subject->id));
    }

    public function test_a_student_sees_their_six_latest_submissions_with_or_without_marks(): void
    {
        $student = User::factory()->student()->create();
        $subject = Subject::factory()->for($student->batch)->create();
        $submit = fn (int $daysAgo): Submission => Submission::factory()
            ->for(Assignment::factory()->for($subject))
            ->for($student, 'student')
            ->create(['submitted_at' => now()->subDays($daysAgo)]);
        $graded = $submit(1);
        $graded->update(['marks' => 18, 'graded_at' => now()]);
        $latest = $submit(0);
        foreach (range(2, 6) as $daysAgo) {
            $submit($daysAgo);
        }

        $this->actingAs($student)->get(route('student.dashboard'))
            ->assertInertia(fn ($page) => $page
                ->has('recentSubmissions', 6)
                ->where('recentSubmissions.0.id', $latest->id)
                ->where('recentSubmissions.0.marks', null)
                ->where('recentSubmissions.1.id', $graded->id)
                ->where('recentSubmissions.1.marks', 18));
    }

    public function test_dashboards_show_only_the_subjects_of_the_current_semester(): void
    {
        $student = User::factory()->student()->create();
        $current = Subject::factory()->for($student->batch)->create(['term' => Term::Fall, 'year' => 2026]);
        Subject::factory()->for($student->batch)->for($current->teacher, 'teacher')
            ->create(['term' => Term::Fall, 'year' => 2025]);

        foreach (['student' => $student, 'teacher' => $current->teacher] as $role => $user) {
            $this->actingAs($user)->get(route("{$role}.dashboard"))
                ->assertInertia(fn ($page) => $page->has('subjects', 1)->where('subjects.0.id', $current->id));
        }
    }
}

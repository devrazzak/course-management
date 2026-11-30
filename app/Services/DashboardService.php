<?php

namespace App\Services;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\Assignment;
use App\Models\Batch;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DashboardService
{
    /**
     * @return array{stats: array<string, int>, pendingTeachers: Collection<int, User>}
     */
    public function forAdmin(): array
    {
        $pendingTeachers = User::query()->where('role', UserRole::Teacher)->where('status', UserStatus::Pending);

        return [
            'stats' => [
                'pending_teachers' => $pendingTeachers->count(),
                'teachers' => $this->activeUsers(UserRole::Teacher),
                'students' => $this->activeUsers(UserRole::Student),
                'batches' => Batch::query()->count(),
                'subjects' => Subject::query()->active()->count(),
            ],
            'pendingTeachers' => $pendingTeachers->with('batch')->oldest()->limit($this->listSize())->get(),
        ];
    }

    /**
     * @return array{stats: array<string, int>, toGrade: Collection<int, Assignment>, subjects: Collection<int, Subject>}
     */
    public function forTeacher(User $teacher): array
    {
        $assignments = Assignment::query()
            ->whereHas('subject', fn (Builder $query) => $query->whereBelongsTo($teacher, 'teacher'));

        return [
            'stats' => [
                'subjects' => $teacher->subjects()->active()->count(),
                'open_assignments' => $assignments->clone()->open()->count(),
                'ungraded_submissions' => Submission::query()
                    ->whereNull('graded_at')
                    ->whereIn('assignment_id', $assignments->clone()->select('id'))
                    ->count(),
            ],
            'toGrade' => $assignments
                ->whereHas('submissions', fn (Builder $query) => $query->whereNull('graded_at'))
                ->with('subject')
                ->withCount(['submissions as ungraded_count' => fn (Builder $query) => $query->whereNull('graded_at')])
                ->oldest('due_at')
                ->limit($this->listSize())
                ->get(),
            'subjects' => $this->latestSubjects($teacher->subjects()->active()),
        ];
    }

    /**
     * @return array{stats: array<string, int>, pending: Collection<int, Assignment>, recentMarks: Collection<int, Submission>, subjects: Collection<int, Subject>}
     */
    public function forStudent(User $student): array
    {
        $isStudied = fn (Builder $query) => $query->studiedBy($student);
        $pending = Assignment::query()
            ->whereHas('subject', $isStudied)
            ->whereDoesntHave('submissions', fn (Builder $query) => $query->whereBelongsTo($student, 'student'))
            ->open();
        $graded = $student->submissions()
            ->whereNotNull('graded_at')
            ->whereHas('assignment.subject', $isStudied);

        return [
            'stats' => [
                'subjects' => Subject::query()->studiedBy($student)->count(),
                'pending_assignments' => $pending->count(),
                'graded_submissions' => $graded->count(),
            ],
            'pending' => $pending
                ->with([
                    'subject',
                    'submissions' => fn (HasMany $query) => $query->whereBelongsTo($student, 'student'),
                ])
                ->oldest('due_at')
                ->limit($this->listSize())
                ->get(),
            'recentMarks' => $graded
                ->with('assignment.subject')
                ->latest('graded_at')
                ->limit($this->listSize())
                ->get(),
            'subjects' => $this->latestSubjects(Subject::query()->studiedBy($student)),
        ];
    }

    /**
     * @param  Builder<Subject>|HasMany<Subject, User>  $subjects
     * @return Collection<int, Subject>
     */
    private function latestSubjects(Builder|HasMany $subjects): Collection
    {
        return $subjects
            ->withDetails()
            ->latestSemesterFirst()
            ->orderBy('code')
            ->limit(config('course.dashboard.subject_cards'))
            ->get();
    }

    private function activeUsers(UserRole $role): int
    {
        return User::query()->where('role', $role)->where('status', UserStatus::Active)->count();
    }

    private function listSize(): int
    {
        return config('course.dashboard.list_size');
    }
}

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
    public function __construct(private readonly SubjectService $subjectService) {}

    /**
     * @return array{stats: array<string, int>, pendingTeachers: Collection<int, User>, teachers: Collection<int, User>, batches: Collection<int, Batch>}
     */
    public function forAdmin(): array
    {
        $pendingTeachers = User::query()->where('role', UserRole::Teacher)->where('status', UserStatus::Pending);
        $isActive = fn (Builder $query) => $query->active();

        return [
            'stats' => [
                'pending_teachers' => $pendingTeachers->count(),
                'teachers' => $this->activeUsers(UserRole::Teacher),
                'students' => $this->activeUsers(UserRole::Student),
                'batches' => Batch::query()->count(),
                'disabled' => User::query()->where('status', UserStatus::Disabled)->count(),
            ],
            'pendingTeachers' => $pendingTeachers->with('batch')->withHistory()->latest('id')->limit($this->listSize())->get(),
            'teachers' => User::query()
                ->where('role', UserRole::Teacher)
                ->where('status', UserStatus::Active)
                ->withCount(['subjects' => $isActive])
                ->latest('id')
                ->limit($this->listSize())
                ->get(),
            'batches' => Batch::query()
                ->with('creator')
                ->withCount(['students', 'subjects' => $isActive])
                ->latest('id')
                ->limit($this->listSize())
                ->get(),
        ];
    }

    /**
     * The subjects are those of the current semester, the latest one that has subjects.
     *
     * @return array{stats: array<string, int>, toGrade: Collection<int, Assignment>, subjects: Collection<int, Subject>}
     */
    public function forTeacher(User $teacher): array
    {
        $assignments = Assignment::query()
            ->whereHas('subject', fn (Builder $query) => $query->whereBelongsTo($teacher, 'teacher'));

        $toGrade = (clone $assignments)
            ->whereHas('submissions', fn (Builder $query) => $query->whereNull('graded_at'));
        $ungraded = Submission::query()
            ->whereNull('graded_at')
            ->whereHas('assignment', fn (Builder $query) => $query->whereIn('id', $assignments->clone()->select('id')));

        return [
            'stats' => [
                // A teacher teaches over many semesters, so all of them count
                'subjects' => $teacher->subjects()->count(),
                'assignments_to_mark' => $toGrade->clone()->count(),
                'submissions_to_mark' => $ungraded->count(),
            ],
            'toGrade' => $toGrade
                ->with('subject')
                ->withCount(['submissions as ungraded_count' => fn (Builder $query) => $query->whereNull('graded_at')])
                ->latest('id')
                ->limit($this->listSize())
                ->get(),
            'subjects' => $this->subjectService->listForTeacher($teacher, null)['subjects'],
        ];
    }

    /**
     * The subjects are those of the current semester, the latest one that has subjects.
     *
     * @return array{stats: array<string, int>, pending: Collection<int, Assignment>, recentSubmissions: Collection<int, Submission>, subjects: Collection<int, Subject>}
     */
    public function forStudent(User $student): array
    {
        $isStudied = fn (Builder $query) => $query->studiedBy($student);
        $pending = Assignment::query()
            ->whereHas('subject', $isStudied)
            ->whereDoesntHave('submissions', fn (Builder $query) => $query->whereBelongsTo($student, 'student'))
            ->open();

        $subjects = $this->subjectService->listForStudent($student, null)['subjects'];

        return [
            'stats' => [
                'to_submit' => $pending->clone()->count(),
                'submitted' => $student->submissions()->whereHas('assignment.subject', $isStudied)->count(),
                'subjects' => $subjects->count(),
            ],
            'pending' => $pending
                ->with([
                    'subject',
                    'submissions' => fn (HasMany $query) => $query->whereBelongsTo($student, 'student'),
                ])
                ->latest('id')
                ->limit($this->listSize())
                ->get(),
            'recentSubmissions' => $student->submissions()
                ->whereHas('assignment.subject', $isStudied)
                ->with('assignment.subject')
                ->latest('submitted_at')
                ->limit(config('course.dashboard.recent_submissions'))
                ->get(),
            'subjects' => $subjects,
        ];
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

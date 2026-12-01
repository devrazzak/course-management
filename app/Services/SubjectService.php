<?php

namespace App\Services;

use App\Enums\UserStatus;
use App\Models\Batch;
use App\Models\Subject;
use App\Models\User;
use App\Support\Semester;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

class SubjectService
{
    public function __construct(private readonly DeletionService $deletionService) {}

    /**
     * @return array{semesters: array<int, array{value: string, label: string}>, semester: ?string, subjects: Collection<int, Subject>}
     */
    public function listForTeacher(User $teacher, ?string $semesterKey): array
    {
        return $this->listBySemester(
            Subject::query()->whereBelongsTo($teacher, 'teacher')->active(),
            $semesterKey,
        );
    }

    /**
     * @return array{semesters: array<int, array{value: string, label: string}>, semester: ?string, subjects: Collection<int, Subject>}
     */
    public function listForStudent(User $student, ?string $semesterKey): array
    {
        return $this->listBySemester(Subject::query()->studiedBy($student), $semesterKey);
    }

    /**
     * The active subjects of every teacher in the batch.
     *
     * @return array{semesters: array<int, array{value: string, label: string}>, semester: ?string, subjects: Collection<int, Subject>}
     */
    public function listForBatch(Batch $batch, ?string $semesterKey): array
    {
        return $this->listBySemester(Subject::query()->whereBelongsTo($batch)->active(), $semesterKey);
    }

    /**
     * Every subject of a semester, archived ones too, with its activity counts.
     *
     * @return array{semesters: array<int, array{value: string, label: string}>, semester: ?string, subjects: Collection<int, Subject>}
     */
    public function listForReport(?string $semesterKey, ?Batch $batch = null): array
    {
        $subjects = Subject::query()
            ->when($batch, fn (Builder $query) => $query->whereBelongsTo($batch))
            ->withCount([
                'submissions',
                'submissions as graded_count' => fn (Builder $query) => $query->whereNotNull('graded_at'),
                // From students who left the batch or were disabled afterwards
                'submissions as outside_submissions_count' => fn (Builder $query) => $query
                    ->whereDoesntHave('student', fn (Builder $query) => $query
                        ->where('status', UserStatus::Active)
                        ->whereColumn('users.batch_id', 'subjects.batch_id')),
            ]);

        $list = $this->listBySemester($subjects, $semesterKey);

        // Subjects of one batch share its model, so each batch is counted once
        (new Collection($list['subjects']->pluck('batch')->unique('id')))->loadCount([
            'students as active_students_count' => fn (Builder $query) => $query->where('status', UserStatus::Active),
        ]);

        return $list;
    }

    /**
     * Every semester, the newest first.
     *
     * @return Collection<int, Subject>
     */
    public function activeOfTeacher(User $teacher): Collection
    {
        return $teacher->subjects()
            ->active()
            ->withDetails()
            ->latestSemesterFirst()
            ->latest('id')
            ->get();
    }

    /**
     * @return Collection<int, Subject>
     */
    public function archivedOfTeacher(User $teacher): Collection
    {
        return $teacher->subjects()
            ->where('is_archived', true)
            ->withDetails()
            ->latestSemesterFirst()
            ->latest('id')
            ->get();
    }

    /**
     * @return Collection<int, Subject>
     */
    public function archivedOfBatch(Batch $batch): Collection
    {
        return $batch->subjects()
            ->where('is_archived', true)
            ->withDetails()
            ->latestSemesterFirst()
            ->latest('id')
            ->get();
    }

    /**
     * @return Collection<int, Subject>
     */
    public function activeOfTeacherInBatch(User $teacher, Batch $batch): Collection
    {
        return $teacher->subjects()
            ->whereBelongsTo($batch)
            ->active()
            ->withDetails()
            ->latestSemesterFirst()
            ->latest('id')
            ->get();
    }

    /**
     * @param  array{batch_id: int, code: string, title: string, term: string, year: int}  $data
     */
    public function create(User $teacher, array $data): Subject
    {
        return $teacher->subjects()->create($data);
    }

    /**
     * @param  array{code: string, title: string, term: string, year: int}  $data
     */
    public function update(Subject $subject, array $data): void
    {
        $subject->update($data);
    }

    public function delete(Subject $subject): void
    {
        $this->deletionService->subject($subject);
    }

    public function setArchived(Subject $subject, bool $isArchived): void
    {
        $subject->update(['is_archived' => $isArchived]);
    }

    /**
     * The subjects of one semester: the asked one, or the latest that has subjects.
     *
     * @param  Builder<Subject>  $subjects
     * @return array{semesters: array<int, array{value: string, label: string}>, semester: ?string, subjects: Collection<int, Subject>}
     */
    private function listBySemester(Builder $subjects, ?string $semesterKey): array
    {
        $semesters = $subjects->clone()
            ->select(['term', 'year'])
            ->distinct()
            ->latestSemesterFirst()
            ->get()
            ->map(fn (Subject $subject): Semester => $subject->semester);

        $semester = $semesters->first(fn (Semester $item): bool => $item->key() === $semesterKey)
            ?? $semesters->first();

        return [
            'semesters' => $semesters->map->toOption()->all(),
            'semester' => $semester?->key(),
            'subjects' => $subjects
                ->where('term', $semester?->term)
                ->where('year', $semester?->year)
                ->withDetails()
                ->latest('id')
                ->get(),
        ];
    }
}

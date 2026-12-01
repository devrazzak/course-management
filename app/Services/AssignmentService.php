<?php

namespace App\Services;

use App\Models\Assignment;
use App\Models\Subject;
use App\Models\User;
use App\Support\Semester;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

class AssignmentService
{
    public function __construct(
        private readonly FileService $fileService,
        private readonly DeletionService $deletionService,
    ) {}

    /**
     * @return Collection<int, Assignment>
     */
    public function listForSubject(Subject $subject): Collection
    {
        return $subject->assignments()->withCount('submissions')->latest('id')->get();
    }

    /**
     * Assignments of the teacher's active subjects in one semester, the newest first.
     *
     * @return Builder<Assignment>
     */
    public function listForTeacher(User $teacher, ?Semester $semester): Builder
    {
        return Assignment::query()
            ->whereHas('subject', fn (Builder $query) => $query
                ->whereBelongsTo($teacher, 'teacher')
                ->active()
                ->where('term', $semester?->term)
                ->where('year', $semester?->year))
            ->with('subject.batch')
            ->withCount('submissions')
            ->latest('id');
    }

    /**
     * Closed assignments of the teacher's active subjects in one semester, the newest first.
     *
     * @return Builder<Assignment>
     */
    public function closedForTeacher(User $teacher, ?Semester $semester): Builder
    {
        return $this->listForTeacher($teacher, $semester)
            ->closed()
            ->withCount(['submissions as ungraded_count' => fn (Builder $query) => $query->whereNull('graded_at')]);
    }

    /**
     * Assignments of the teacher with work still to mark, the earliest deadline first: those have all their work in.
     *
     * @return Builder<Assignment>
     */
    public function waitingForMarks(User $teacher): Builder
    {
        $ungraded = fn (Builder $query) => $query->whereNull('graded_at');

        return Assignment::query()
            ->whereHas('subject', fn (Builder $query) => $query->whereBelongsTo($teacher, 'teacher'))
            ->whereHas('submissions', $ungraded)
            ->with('subject.batch')
            ->withCount(['submissions as ungraded_count' => $ungraded])
            ->orderBy('due_at')
            ->orderBy('id');
    }

    /**
     * Assignments that carry only the submission of this student.
     *
     * @return Collection<int, Assignment>
     */
    public function listForStudent(Subject $subject, User $student): Collection
    {
        return $subject->assignments()
            ->with(['submissions' => fn (HasMany $query) => $query->whereBelongsTo($student, 'student')])
            ->latest('id')
            ->get();
    }

    /**
     * Assignments of the student's subjects in one semester, each with only their own submission,
     * the earliest deadline first.
     *
     * @return Collection<int, Assignment>
     */
    public function listForStudentBySemester(User $student, ?Semester $semester): Collection
    {
        return Assignment::query()
            ->whereHas('subject', fn (Builder $query) => $query
                ->studiedBy($student)
                ->where('term', $semester?->term)
                ->where('year', $semester?->year))
            ->with([
                'subject',
                'submissions' => fn (HasMany $query) => $query->whereBelongsTo($student, 'student'),
            ])
            ->orderBy('due_at')
            ->orderBy('id')
            ->get();
    }

    /**
     * @param  array{exam: string, title: string, description: ?string, due_at: string, total_marks: int, allow_late: bool}  $data
     */
    public function create(Subject $subject, array $data, ?UploadedFile $attachment): Assignment
    {
        // The folder is named after the assignment ID, so the record comes first
        return DB::transaction(function () use ($subject, $data, $attachment): Assignment {
            $assignment = $subject->assignments()->create($data);

            if ($attachment) {
                $assignment->update(['attachment_path' => $this->storeAttachment($assignment, $attachment)]);
            }

            return $assignment;
        });
    }

    /**
     * @param  array{exam: string, title: string, description: ?string, total_marks: int, allow_late: bool}  $data
     */
    public function update(Assignment $assignment, array $data, ?UploadedFile $attachment): void
    {
        $oldPath = $assignment->attachment_path;

        if ($attachment) {
            $data['attachment_path'] = $this->storeAttachment($assignment, $attachment);
        }

        $assignment->update($data);

        if ($attachment) {
            $this->fileService->delete($oldPath);
        }
    }

    public function extendDeadline(Assignment $assignment, string $dueAt): void
    {
        $assignment->update(['due_at' => $dueAt]);
    }

    public function removeAttachment(Assignment $assignment): void
    {
        $path = $assignment->attachment_path;

        $assignment->update(['attachment_path' => null]);
        $this->fileService->delete($path);
    }

    public function delete(Assignment $assignment): void
    {
        $this->deletionService->assignment($assignment);
    }

    private function storeAttachment(Assignment $assignment, UploadedFile $attachment): string
    {
        return $this->fileService->store($attachment, "assignments/{$assignment->id}");
    }
}

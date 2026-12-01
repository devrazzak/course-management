<?php

namespace App\Services;

use App\Models\Assignment;
use App\Models\Batch;
use App\Models\Lecture;
use App\Models\Subject;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

/**
 * Deletes a record with everything that depends on it, and the uploaded files after the commit. The foreign keys
 * stay restrictive, so nothing disappears unless it is named here. The policies decide who may delete what.
 */
class DeletionService
{
    public function __construct(private readonly FileService $fileService) {}

    public function assignment(Assignment $assignment): void
    {
        DB::transaction(fn () => $this->assignments(Assignment::query()->whereKey($assignment->id)));
    }

    public function subject(Subject $subject): void
    {
        DB::transaction(fn () => $this->subjects(Subject::query()->whereKey($subject->id)));
    }

    /** The students of the batch and all its subjects go with it. */
    public function batch(Batch $batch): void
    {
        DB::transaction(function () use ($batch): void {
            $this->subjects(Subject::query()->whereBelongsTo($batch));
            $batch->students()->get()->each(fn (User $student) => $this->account($student));
            $batch->delete();
        });
    }

    /** Batches hold other people's records, so the ones this user created pass to the heir. */
    public function user(User $user, User $heir): void
    {
        DB::transaction(function () use ($user, $heir): void {
            $user->createdBatches()->update(['created_by' => $heir->id]);
            $this->subjects(Subject::query()->whereBelongsTo($user, 'teacher'));
            $this->account($user);
        });
    }

    /**
     * What goes with a batch, for the confirmation.
     *
     * @return array{students: int, subjects: int, lectures: int, assignments: int, submissions: int}
     */
    public function batchContents(Batch $batch): array
    {
        $inBatch = fn (Builder $query) => $query->whereBelongsTo($batch);

        return [
            'students' => $batch->students()->count(),
            'subjects' => $batch->subjects()->count(),
            'lectures' => Lecture::query()->whereHas('subject', $inBatch)->count(),
            'assignments' => Assignment::query()->whereHas('subject', $inBatch)->count(),
            // Also what its students handed in elsewhere, before they joined this batch
            'submissions' => Submission::query()
                ->whereHas('assignment.subject', $inBatch)
                ->orWhereHas('student', $inBatch)
                ->count(),
        ];
    }

    /** @param Builder<Subject> $subjects */
    private function subjects(Builder $subjects): void
    {
        $ids = $subjects->pluck('id');
        $this->assignments(Assignment::query()->whereIn('subject_id', $ids));

        $lectures = Lecture::query()->whereIn('subject_id', $ids);
        $this->deleteFilesAfterCommit($lectures->clone()->pluck('file_path')->all());
        $lectures->delete();

        Subject::query()->whereIn('id', $ids)->delete();
    }

    /** @param Builder<Assignment> $assignments */
    private function assignments(Builder $assignments): void
    {
        $ids = $assignments->pluck('id');
        $this->submissions(Submission::query()->whereIn('assignment_id', $ids));

        $found = Assignment::query()->whereIn('id', $ids);
        $this->deleteFilesAfterCommit($found->clone()->pluck('attachment_path')->all());
        $found->delete();
    }

    /** @param Builder<Submission> $submissions */
    private function submissions(Builder $submissions): void
    {
        $this->deleteFilesAfterCommit($submissions->clone()->pluck('file_path')->all());
        $submissions->delete();
    }

    private function account(User $user): void
    {
        $this->submissions(Submission::query()->whereBelongsTo($user, 'student'));
        $this->deleteFilesAfterCommit([$user->avatar_path]);
        $user->delete();
    }

    /** @param array<int, ?string> $paths */
    private function deleteFilesAfterCommit(array $paths): void
    {
        DB::afterCommit(function () use ($paths): void {
            foreach ($paths as $path) {
                $this->fileService->delete($path);
            }
        });
    }
}

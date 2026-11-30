<?php

namespace App\Services;

use App\Enums\UserStatus;
use App\Models\Assignment;
use App\Models\Submission;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SubmissionService
{
    public function __construct(private readonly FileService $fileService) {}

    public function findForStudent(Assignment $assignment, User $student): ?Submission
    {
        return $assignment->submissions()->whereBelongsTo($student, 'student')->first();
    }

    /**
     * The active students of the batch, and everyone who submitted, each with their submission (or none).
     *
     * @return Collection<int, User>
     */
    public function roster(Assignment $assignment): Collection
    {
        $students = User::query()
            ->where(fn (Builder $query) => $query
                ->where('batch_id', $assignment->subject->batch_id)
                ->where('status', UserStatus::Active))
            ->orWhereHas('submissions', fn (Builder $query) => $query->whereBelongsTo($assignment))
            ->with(['submissions' => fn (HasMany $query) => $query->whereBelongsTo($assignment)])
            ->orderBy('university_id')
            ->get();

        $students->pluck('submissions')->flatten()->each->setRelation('assignment', $assignment);

        return $students;
    }

    /** Why the student cannot submit now, or null when they can. */
    public function blockReason(Assignment $assignment, ?Submission $submission): ?string
    {
        return match (true) {
            $submission?->is_graded => 'Your submission is graded and cannot be replaced.',
            $assignment->is_closed => 'The deadline has passed and late submissions are not allowed.',
            default => null,
        };
    }

    /**
     * Submit for the first time, or replace the earlier file.
     *
     * @throws ValidationException
     */
    public function submit(Assignment $assignment, User $student, UploadedFile $file): Submission
    {
        return DB::transaction(function () use ($assignment, $student, $file): Submission {
            // Locked, so the teacher cannot grade the old file while it is replaced
            $submission = $assignment->submissions()->whereBelongsTo($student, 'student')->lockForUpdate()->first();
            $reason = $this->blockReason($assignment, $submission);

            if ($reason) {
                throw ValidationException::withMessages(['file' => $reason]);
            }

            $oldPath = $submission?->file_path;

            $submission = $assignment->submissions()->updateOrCreate(['student_id' => $student->id], [
                'file_path' => $this->fileService->store($file, "submissions/{$assignment->id}"),
                'submitted_at' => now(),
            ]);

            DB::afterCommit(fn () => $this->fileService->delete($oldPath));

            return $submission;
        });
    }

    public function grade(Submission $submission, float $marks, ?string $feedback): void
    {
        $submission->update(['marks' => $marks, 'feedback' => $feedback, 'graded_at' => now()]);
    }
}

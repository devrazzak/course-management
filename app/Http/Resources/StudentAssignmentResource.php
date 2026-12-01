<?php

namespace App\Http\Resources;

use App\Enums\SubmissionStatus;
use App\Models\Assignment;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * An assignment in the list of one student, with the status of their submission.
 *
 * @mixin Assignment
 */
class StudentAssignmentResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $submission = $this->submissions->first();

        return [
            'id' => $this->id,
            'exam' => $this->exam,
            'title' => $this->title,
            'subject_code' => $this->whenLoaded('subject', fn (): string => $this->subject->code),
            'subject_title' => $this->whenLoaded('subject', fn (): string => $this->subject->title),
            'due_at' => $this->due_at->toIso8601String(),
            'total_marks' => $this->total_marks,
            'is_closed' => $this->is_closed,
            'status' => $submission?->status ?? SubmissionStatus::Pending,
            'marks' => $submission?->marks === null ? null : (float) $submission->marks,
        ];
    }
}

<?php

namespace App\Http\Resources;

use App\Models\Assignment;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Assignment
 */
class AssignmentResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'exam' => $this->exam,
            'title' => $this->title,
            'subject_code' => $this->whenLoaded('subject', fn (): string => $this->subject->code),
            'description' => $this->description,
            'has_attachment' => $this->attachment_path !== null,
            'due_at' => $this->due_at->toIso8601String(),
            'total_marks' => $this->total_marks,
            'allow_late' => $this->allow_late,
            'is_closed' => $this->is_closed,
            'submissions_count' => $this->whenCounted('submissions'),
            'ungraded_count' => $this->whenCounted('ungraded'),
        ];
    }
}

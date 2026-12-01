<?php

namespace App\Http\Resources;

use App\Models\Assignment;
use App\Support\PdfFile;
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
            'subject_title' => $this->whenLoaded('subject', fn (): string => $this->subject->title),
            // Only where a list mixes batches, as on the teacher dashboard and assignments page
            'batch_name' => $this->when(
                $this->relationLoaded('subject') && $this->subject->relationLoaded('batch'),
                fn (): string => $this->subject->batch->name,
            ),
            'description' => $this->description,
            'has_attachment' => $this->attachment_path !== null,
            'attachment_is_pdf' => PdfFile::is($this->attachment_path),
            'due_at' => $this->due_at->toIso8601String(),
            'total_marks' => $this->total_marks,
            'allow_late' => $this->allow_late,
            'is_closed' => $this->is_closed,
            'submissions_count' => $this->whenCounted('submissions'),
            'ungraded_count' => $this->whenCounted('ungraded'),
        ];
    }
}

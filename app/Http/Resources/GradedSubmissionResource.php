<?php

namespace App\Http\Resources;

use App\Models\Submission;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Submission
 */
class GradedSubmissionResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'assignment_id' => $this->assignment_id,
            'assignment_title' => $this->assignment->title,
            'subject_code' => $this->assignment->subject->code,
            'marks' => (float) $this->marks,
            'total_marks' => $this->assignment->total_marks,
            'graded_at' => $this->graded_at->toIso8601String(),
        ];
    }
}

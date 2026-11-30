<?php

namespace App\Http\Resources;

use App\Models\Subject;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Subject
 */
class SubjectReportResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'title' => $this->title,
            'batch_name' => $this->batch->name,
            'teacher_name' => $this->teacher->name,
            'lectures_count' => $this->lectures_count,
            'assignments_count' => $this->assignments_count,
            'submissions_count' => $this->submissions_count,
            'graded_count' => $this->graded_count,
            'expected_count' => $this->expected_submissions_count,
        ];
    }
}

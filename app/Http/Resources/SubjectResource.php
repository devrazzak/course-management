<?php

namespace App\Http\Resources;

use App\Models\Subject;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Subject
 */
class SubjectResource extends JsonResource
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
            'term' => $this->term,
            'year' => $this->year,
            'semester' => $this->semester->label(),
            'is_archived' => $this->is_archived,
            'batch_id' => $this->batch_id,
            'batch_name' => $this->batch->name,
            'teacher_name' => $this->teacher->name,
            'teacher_avatar_url' => $this->teacher->avatar_url,
            'lectures_count' => $this->whenCounted('lectures'),
            'assignments_count' => $this->whenCounted('assignments'),
        ];
    }
}

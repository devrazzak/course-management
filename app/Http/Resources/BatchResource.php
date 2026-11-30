<?php

namespace App\Http\Resources;

use App\Models\Batch;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Batch
 */
class BatchResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'creator_name' => $this->creator->name,
            'creator_avatar_url' => $this->creator->avatar_url,
            'students_count' => $this->whenCounted('students'),
            'subjects_count' => $this->whenCounted('subjects'),
        ];
    }
}

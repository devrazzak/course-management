<?php

namespace App\Http\Resources;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin User
 */
class UserResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'avatar_url' => $this->avatar_url,
            'email' => $this->email,
            'role' => $this->role,
            'university_id' => $this->university_id,
            'designation' => $this->designation,
            'batch_id' => $this->batch_id,
            'batch_name' => $this->batch?->name,
            'status' => $this->status,
            'reject_reason' => $this->reject_reason,
            // Only loaded for the user list, whose delete confirmation names them
            'subjects_count' => $this->whenCounted('subjects'),
            'submissions_count' => $this->whenCounted('submissions'),
            'created_batches_count' => $this->whenCounted('createdBatches'),
            'can' => [
                'review' => $request->user()->can('review', $this->resource),
                'enable' => $request->user()->can('enable', $this->resource),
                'disable' => $request->user()->can('disable', $this->resource),
                'reset_password' => $request->user()->can('resetPassword', $this->resource),
                'delete' => $request->user()->can('delete', $this->resource),
                'change_batch' => $request->user()->can('changeBatch', $this->resource),
            ],
        ];
    }
}

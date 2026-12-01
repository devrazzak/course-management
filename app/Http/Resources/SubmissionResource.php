<?php

namespace App\Http\Resources;

use App\Models\Submission;
use App\Support\PdfFile;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Submission
 */
class SubmissionResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'status' => $this->status,
            'is_late' => $this->is_late,
            'is_pdf' => PdfFile::is($this->file_path),
            'submitted_at' => $this->submitted_at->toIso8601String(),
            'marks' => $this->marks === null ? null : (float) $this->marks,
            'feedback' => $this->feedback,
            'graded_at' => $this->graded_at?->toIso8601String(),
        ];
    }
}

<?php

namespace App\Http\Resources;

use App\Models\Lecture;
use App\Support\PdfFile;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Lecture
 */
class LectureResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'exam' => $this->exam,
            'lecture_no' => $this->lecture_no,
            'title' => $this->title,
            'description' => $this->description,
            'is_pdf' => PdfFile::is($this->file_path),
            'created_at' => $this->created_at->toIso8601String(),
        ];
    }
}

<?php

namespace App\Models;

use App\Enums\Exam;
use App\Support\DownloadName;
use Database\Factories\LectureFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['subject_id', 'exam', 'lecture_no', 'title', 'description', 'file_path'])]
class Lecture extends Model
{
    /** @use HasFactory<LectureFactory> */
    use HasFactory;

    /** @return BelongsTo<Subject, $this> */
    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class);
    }

    /** @return Attribute<string, never> */
    protected function downloadName(): Attribute
    {
        return Attribute::get(fn (): string => DownloadName::make(
            "{$this->subject->code} lecture {$this->lecture_no} {$this->title}",
            $this->file_path,
        ));
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['exam' => Exam::class];
    }
}

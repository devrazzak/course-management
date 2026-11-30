<?php

namespace App\Models;

use App\Enums\SubmissionStatus;
use App\Support\DownloadName;
use Database\Factories\SubmissionFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['assignment_id', 'student_id', 'file_path', 'submitted_at', 'marks', 'feedback', 'graded_at'])]
class Submission extends Model
{
    /** @use HasFactory<SubmissionFactory> */
    use HasFactory;

    /** @return BelongsTo<Assignment, $this> */
    public function assignment(): BelongsTo
    {
        return $this->belongsTo(Assignment::class);
    }

    /** @return BelongsTo<User, $this> */
    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    /** @return Attribute<bool, never> */
    protected function isLate(): Attribute
    {
        return Attribute::get(fn (): bool => $this->submitted_at->gt($this->assignment->due_at));
    }

    /** @return Attribute<bool, never> */
    protected function isGraded(): Attribute
    {
        return Attribute::get(fn (): bool => $this->graded_at !== null);
    }

    /** @return Attribute<SubmissionStatus, never> */
    protected function status(): Attribute
    {
        return Attribute::get(fn (): SubmissionStatus => match (true) {
            $this->is_graded => SubmissionStatus::Graded,
            $this->is_late => SubmissionStatus::Late,
            default => SubmissionStatus::Submitted,
        });
    }

    /** @return Attribute<string, never> */
    protected function downloadName(): Attribute
    {
        return Attribute::get(fn (): string => DownloadName::make(
            "{$this->student->university_id} {$this->assignment->title}",
            $this->file_path,
        ));
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'submitted_at' => 'datetime',
            'marks' => 'decimal:2',
            'graded_at' => 'datetime',
        ];
    }
}

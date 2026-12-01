<?php

namespace App\Models;

use App\Enums\Exam;
use App\Support\DownloadName;
use Database\Factories\AssignmentFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['subject_id', 'exam', 'title', 'description', 'attachment_path', 'due_at', 'total_marks', 'allow_late'])]
class Assignment extends Model
{
    /** @use HasFactory<AssignmentFactory> */
    use HasFactory;

    /** @return BelongsTo<Subject, $this> */
    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class);
    }

    /** @return HasMany<Submission, $this> */
    public function submissions(): HasMany
    {
        // Submissions need their assignment to know whether they are late
        return $this->hasMany(Submission::class)->chaperone();
    }

    /**
     * Assignments that still accept submissions, the opposite of `is_closed`.
     *
     * @param  Builder<self>  $query
     */
    #[Scope]
    protected function open(Builder $query): void
    {
        $query->where(fn (Builder $query) => $query->where('due_at', '>=', now())->orWhere('allow_late', true));
    }

    /**
     * Assignments that no longer accept submissions, the same rule as `is_closed`.
     *
     * @param  Builder<self>  $query
     */
    #[Scope]
    protected function closed(Builder $query): void
    {
        $query->where('due_at', '<', now())->where('allow_late', false);
    }

    /** @return Attribute<bool, never> */
    protected function isClosed(): Attribute
    {
        return Attribute::get(fn (): bool => ! $this->allow_late && $this->due_at->isPast());
    }

    /** @return Attribute<string, never> */
    protected function attachmentName(): Attribute
    {
        return Attribute::get(fn (): string => DownloadName::make(
            "{$this->subject->code} {$this->title}",
            $this->attachment_path,
        ));
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'exam' => Exam::class,
            'due_at' => 'datetime',
            'allow_late' => 'boolean',
        ];
    }
}

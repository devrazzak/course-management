<?php

namespace App\Models;

use App\Enums\Term;
use Database\Factories\SubjectFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['batch_id', 'teacher_id', 'code', 'title', 'term', 'year', 'is_archived'])]
class Subject extends Model
{
    /** @use HasFactory<SubjectFactory> */
    use HasFactory;

    /** @return BelongsTo<Batch, $this> */
    public function batch(): BelongsTo
    {
        return $this->belongsTo(Batch::class);
    }

    /** @return BelongsTo<User, $this> */
    public function teacher(): BelongsTo
    {
        return $this->belongsTo(User::class, 'teacher_id');
    }

    /** @return HasMany<Lecture, $this> */
    public function lectures(): HasMany
    {
        return $this->hasMany(Lecture::class);
    }

    /** @return HasMany<Assignment, $this> */
    public function assignments(): HasMany
    {
        return $this->hasMany(Assignment::class);
    }

    /** @param Builder<self> $query */
    #[Scope]
    protected function active(Builder $query): void
    {
        $query->where('is_archived', false);
    }

    /**
     * Newest semester first. MySQL sorts the term enum by its declared order (spring, summer, fall).
     *
     * @param  Builder<self>  $query
     */
    #[Scope]
    protected function latestSemesterFirst(Builder $query): void
    {
        $query->orderByDesc('year')->orderByDesc('term');
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'term' => Term::class,
            'is_archived' => 'boolean',
        ];
    }
}

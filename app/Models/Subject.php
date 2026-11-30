<?php

namespace App\Models;

use App\Enums\Term;
use App\Support\Semester;
use Database\Factories\SubjectFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;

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

    /** @return HasManyThrough<Submission, Assignment, $this> */
    public function submissions(): HasManyThrough
    {
        return $this->hasManyThrough(Submission::class, Assignment::class);
    }

    /**
     * One per assignment from every active student, plus those of others who did submit.
     * Needs the counts of the report list.
     *
     * @return Attribute<int, never>
     */
    protected function expectedSubmissionsCount(): Attribute
    {
        return Attribute::get(fn (): int => $this->assignments_count * $this->batch->active_students_count
            + $this->outside_submissions_count);
    }

    /** @return Attribute<Semester, never> */
    protected function semester(): Attribute
    {
        return Attribute::get(fn (): Semester => new Semester($this->term, $this->year));
    }

    /** @param Builder<self> $query */
    #[Scope]
    protected function active(Builder $query): void
    {
        $query->where('is_archived', false);
    }

    /**
     * Subjects a student can see: own batch and not archived.
     *
     * @param  Builder<self>  $query
     */
    #[Scope]
    protected function studiedBy(Builder $query, User $student): void
    {
        $query->where('batch_id', $student->batch_id)->active();
    }

    /**
     * What the subject lists show.
     *
     * @param  Builder<self>  $query
     */
    #[Scope]
    protected function withDetails(Builder $query): void
    {
        $query->with(['batch', 'teacher'])->withCount(['lectures', 'assignments']);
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

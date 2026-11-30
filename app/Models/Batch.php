<?php

namespace App\Models;

use App\Enums\UserRole;
use Database\Factories\BatchFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'created_by'])]
class Batch extends Model
{
    /** @use HasFactory<BatchFactory> */
    use HasFactory;

    /** @return BelongsTo<User, $this> */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /** @return HasMany<User, $this> */
    public function students(): HasMany
    {
        return $this->hasMany(User::class)->where('role', UserRole::Student);
    }

    /** @return HasMany<Subject, $this> */
    public function subjects(): HasMany
    {
        return $this->hasMany(Subject::class);
    }

    /**
     * Batches the teacher created or teaches in.
     *
     * @param  Builder<self>  $query
     */
    #[Scope]
    protected function visibleToTeacher(Builder $query, User $teacher): void
    {
        $query->where(fn (Builder $query) => $query
            ->where('created_by', $teacher->id)
            ->orWhereHas('subjects', fn (Builder $query) => $query->where('teacher_id', $teacher->id)));
    }
}

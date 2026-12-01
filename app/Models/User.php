<?php

namespace App\Models;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;

#[Fillable([
    'name',
    'email',
    'phone',
    'password',
    'role',
    'university_id',
    'designation',
    'avatar_path',
    'batch_id',
    'status',
    'must_change_password',
    'reject_reason',
])]
#[Hidden(['password'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory;

    // There is no "remember me" feature, so the table has no remember_token column
    protected $rememberTokenName = '';

    /**
     * The address of the profile picture. The file name is part of the address, so a new picture is not hidden by the cached one.
     *
     * @return Attribute<?string, never>
     */
    protected function avatarUrl(): Attribute
    {
        return Attribute::get(fn (): ?string => $this->avatar_path
            ? route('users.photo', ['user' => $this->id, 'v' => pathinfo($this->avatar_path, PATHINFO_FILENAME)])
            : null);
    }

    /** @return BelongsTo<Batch, $this> */
    public function batch(): BelongsTo
    {
        return $this->belongsTo(Batch::class);
    }

    /** @return HasMany<Subject, $this> */
    public function subjects(): HasMany
    {
        return $this->hasMany(Subject::class, 'teacher_id');
    }

    /** @return HasMany<Submission, $this> */
    public function submissions(): HasMany
    {
        return $this->hasMany(Submission::class, 'student_id');
    }

    /** @return HasMany<Batch, $this> */
    public function createdBatches(): HasMany
    {
        return $this->hasMany(Batch::class, 'created_by');
    }

    public function hasRole(UserRole $role): bool
    {
        return $this->role === $role;
    }

    /** @param Builder<self> $query */
    #[Scope]
    protected function search(Builder $query, string $term): void
    {
        $query->whereAny(['name', 'email', 'university_id'], 'like', "%{$term}%");
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'role' => UserRole::class,
            'status' => UserStatus::class,
            'must_change_password' => 'boolean',
        ];
    }
}

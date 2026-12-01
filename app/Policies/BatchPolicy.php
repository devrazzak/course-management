<?php

namespace App\Policies;

use App\Enums\UserRole;
use App\Models\Batch;
use App\Models\User;

class BatchPolicy
{
    public function viewAny(User $user): bool
    {
        return $this->isStaff($user);
    }

    public function create(User $user): bool
    {
        return $this->isStaff($user);
    }

    public function view(User $user, Batch $batch): bool
    {
        return match ($user->role) {
            UserRole::Admin => true,
            UserRole::Teacher => Batch::query()->visibleToTeacher($user)->whereKey($batch->id)->exists(),
            UserRole::Student => false,
        };
    }

    public function delete(User $user, Batch $batch): bool
    {
        // The admin may delete any batch; its students and subjects go with it
        return $user->hasRole(UserRole::Admin)
            || ($batch->created_by === $user->id
                && $batch->students()->doesntExist()
                && $batch->subjects()->doesntExist());
    }

    private function isStaff(User $user): bool
    {
        return $user->hasRole(UserRole::Admin) || $user->hasRole(UserRole::Teacher);
    }
}

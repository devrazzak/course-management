<?php

namespace App\Policies;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\User;

class UserPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRole(UserRole::Admin);
    }

    public function create(User $user): bool
    {
        return $user->hasRole(UserRole::Admin);
    }

    /** Approve or reject a teacher registration. */
    public function review(User $user, User $target): bool
    {
        return $user->hasRole(UserRole::Admin)
            && $target->hasRole(UserRole::Teacher)
            && $target->status === UserStatus::Pending;
    }

    public function enable(User $user, User $target): bool
    {
        return $this->managesAccount($user, $target) && $target->status === UserStatus::Disabled;
    }

    public function disable(User $user, User $target): bool
    {
        return $this->managesAccount($user, $target) && $target->status === UserStatus::Active;
    }

    public function resetPassword(User $user, User $target): bool
    {
        return $this->managesAccount($user, $target);
    }

    public function changeBatch(User $user, User $target): bool
    {
        return $user->hasRole(UserRole::Admin) && $target->hasRole(UserRole::Student);
    }

    /** A user with history is disabled instead. */
    public function delete(User $user, User $target): bool
    {
        return $this->managesAccount($user, $target) && ! $target->hasHistory();
    }

    /** Admin accounts are only managed through the seeder. */
    private function managesAccount(User $user, User $target): bool
    {
        return $user->hasRole(UserRole::Admin) && ! $target->hasRole(UserRole::Admin);
    }
}

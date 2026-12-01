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

    /**
     * Pictures of teachers and the admin show on cards that everyone sees. The picture of a student is for
     * the student, the admin and the teachers who have them in a batch or got a submission from them.
     */
    public function viewPhoto(User $user, User $target): bool
    {
        if ($user->is($target) || $user->hasRole(UserRole::Admin) || ! $target->hasRole(UserRole::Student)) {
            return true;
        }

        return $user->hasRole(UserRole::Teacher)
            && ($user->subjects()->where('batch_id', $target->batch_id)->exists()
                || $target->submissions()->whereRelation('assignment.subject', 'teacher_id', $user->id)->exists());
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

    /** The admin deletes any account but the own one, so at least one admin always stays. */
    public function delete(User $user, User $target): bool
    {
        return $user->hasRole(UserRole::Admin) && ! $user->is($target);
    }

    /** Admin accounts are not edited here; they can only be deleted. */
    private function managesAccount(User $user, User $target): bool
    {
        return $user->hasRole(UserRole::Admin) && ! $target->hasRole(UserRole::Admin);
    }
}

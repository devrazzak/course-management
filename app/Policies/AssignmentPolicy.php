<?php

namespace App\Policies;

use App\Enums\UserRole;
use App\Models\Assignment;
use App\Models\User;

class AssignmentPolicy
{
    public function view(User $user, Assignment $assignment): bool
    {
        return $user->can('view', $assignment->subject);
    }

    /** Deadline and grading rules are checked when the file is submitted. */
    public function submit(User $user, Assignment $assignment): bool
    {
        return $user->can('study', $assignment->subject);
    }

    public function manage(User $user, Assignment $assignment): bool
    {
        return $user->can('manage', $assignment->subject);
    }

    public function delete(User $user, Assignment $assignment): bool
    {
        return $user->hasRole(UserRole::Admin)
            || ($this->manage($user, $assignment) && $assignment->submissions()->doesntExist());
    }
}

<?php

namespace App\Policies;

use App\Models\Assignment;
use App\Models\User;

class AssignmentPolicy
{
    public function view(User $user, Assignment $assignment): bool
    {
        return $user->can('view', $assignment->subject);
    }

    public function manage(User $user, Assignment $assignment): bool
    {
        return $user->can('manage', $assignment->subject);
    }

    public function delete(User $user, Assignment $assignment): bool
    {
        return $this->manage($user, $assignment) && $assignment->submissions()->doesntExist();
    }
}

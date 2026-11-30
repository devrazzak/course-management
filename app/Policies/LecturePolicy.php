<?php

namespace App\Policies;

use App\Models\Lecture;
use App\Models\User;

class LecturePolicy
{
    public function view(User $user, Lecture $lecture): bool
    {
        return $user->can('view', $lecture->subject);
    }

    public function manage(User $user, Lecture $lecture): bool
    {
        return $user->can('manage', $lecture->subject);
    }
}

<?php

namespace App\Policies;

use App\Enums\UserRole;
use App\Models\Subject;
use App\Models\User;

class SubjectPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRole(UserRole::Teacher) || $user->hasRole(UserRole::Student);
    }

    /** Activity counts of every subject. */
    public function viewReport(User $user): bool
    {
        return $user->hasRole(UserRole::Admin);
    }

    public function create(User $user): bool
    {
        return $user->hasRole(UserRole::Admin) || $user->hasRole(UserRole::Teacher);
    }

    public function view(User $user, Subject $subject): bool
    {
        return $this->manage($user, $subject) || $this->study($user, $subject);
    }

    /** Edit or archive the subject and manage everything inside it. */
    public function manage(User $user, Subject $subject): bool
    {
        return $user->hasRole(UserRole::Admin)
            || ($user->hasRole(UserRole::Teacher) && $subject->teacher_id === $user->id);
    }

    /** For a teacher, a subject with content is archived instead. */
    public function delete(User $user, Subject $subject): bool
    {
        return $user->hasRole(UserRole::Admin)
            || ($this->manage($user, $subject)
                && $subject->lectures()->doesntExist()
                && $subject->assignments()->doesntExist());
    }

    /** Take part as a student. */
    public function study(User $user, Subject $subject): bool
    {
        return $user->hasRole(UserRole::Student)
            && $subject->batch_id === $user->batch_id
            && ! $subject->is_archived;
    }
}

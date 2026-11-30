<?php

namespace App\Policies;

use App\Models\Submission;
use App\Models\User;

class SubmissionPolicy
{
    /** The teacher of the subject, or the student who submitted. */
    public function view(User $user, Submission $submission): bool
    {
        $subject = $submission->assignment->subject;

        return $user->can('manage', $subject)
            || ($submission->student_id === $user->id && $user->can('study', $subject));
    }

    public function grade(User $user, Submission $submission): bool
    {
        return $user->can('manage', $submission->assignment->subject);
    }
}

<?php

namespace App\Http\Requests\Teacher;

class UpdateSubjectRequest extends SubjectRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        $subject = $this->route('subject');

        return $this->subjectRules($subject->batch_id, $subject);
    }
}

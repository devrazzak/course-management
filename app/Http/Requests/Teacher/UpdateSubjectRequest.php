<?php

namespace App\Http\Requests\Teacher;

class UpdateSubjectRequest extends SubjectRequest
{
    /** Before validation, so its messages never tell anything about a record of someone else. */
    public function authorize(): bool
    {
        return $this->user()->can('manage', $this->route('subject'));
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        $subject = $this->route('subject');

        return $this->subjectRules($subject->batch_id, $subject);
    }
}

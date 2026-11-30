<?php

namespace App\Http\Requests\Teacher;

use App\Rules\UploadRules;

class StoreLectureRequest extends LectureRequest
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
        return [
            ...$this->lectureRules($this->route('subject')->id),
            'file' => ['required', ...UploadRules::for('lecture')],
        ];
    }
}

<?php

namespace App\Http\Requests\Teacher;

use App\Rules\UploadRules;

class StoreLectureRequest extends LectureRequest
{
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

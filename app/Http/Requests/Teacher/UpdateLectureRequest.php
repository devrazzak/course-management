<?php

namespace App\Http\Requests\Teacher;

use App\Rules\UploadRules;

class UpdateLectureRequest extends LectureRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        $lecture = $this->route('lecture');

        return [
            ...$this->lectureRules($lecture->subject_id, $lecture),
            'file' => ['nullable', ...UploadRules::for('lecture')],
        ];
    }
}

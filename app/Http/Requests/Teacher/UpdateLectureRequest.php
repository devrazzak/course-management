<?php

namespace App\Http\Requests\Teacher;

use App\Rules\UploadRules;

class UpdateLectureRequest extends LectureRequest
{
    /** Before validation, so its messages never tell anything about a record of someone else. */
    public function authorize(): bool
    {
        return $this->user()->can('manage', $this->route('lecture'));
    }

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

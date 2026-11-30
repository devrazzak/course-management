<?php

namespace App\Http\Requests\Teacher;

use App\Enums\Exam;
use App\Models\Lecture;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

abstract class LectureRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    protected function lectureRules(int $subjectId, ?Lecture $lecture = null): array
    {
        $isUnique = Rule::unique(Lecture::class)->where('subject_id', $subjectId)->ignore($lecture);

        return [
            'exam' => ['required', Rule::enum(Exam::class)],
            'lecture_no' => ['required', 'integer', 'between:1,999', $isUnique],
            'title' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:2000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ['lecture_no.unique' => 'This subject already has a lecture with this number.'];
    }
}

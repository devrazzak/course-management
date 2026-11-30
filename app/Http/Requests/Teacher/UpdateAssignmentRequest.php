<?php

namespace App\Http\Requests\Teacher;

use App\Enums\Exam;
use App\Rules\UploadRules;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/** The deadline is missing on purpose: it can only be extended, through its own request. */
class UpdateAssignmentRequest extends FormRequest
{
    /** Before validation, so its messages never tell anything about a record of someone else. */
    public function authorize(): bool
    {
        return $this->user()->can('manage', $this->route('assignment'));
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'exam' => ['required', Rule::enum(Exam::class)],
            'title' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:5000'],
            'attachment' => ['nullable', ...UploadRules::for('assignment')],
            'total_marks' => ['required', 'integer', 'max:999', "min:{$this->lowestTotalMarks()}"],
            'allow_late' => ['required', 'boolean'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ['total_marks.min' => 'The total marks must be at least :min, so no given marks are above it.'];
    }

    private function lowestTotalMarks(): int
    {
        return max(1, (int) ceil((float) $this->route('assignment')->submissions()->max('marks')));
    }
}

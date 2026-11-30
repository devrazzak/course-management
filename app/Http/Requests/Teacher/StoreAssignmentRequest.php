<?php

namespace App\Http\Requests\Teacher;

use App\Enums\Exam;
use App\Rules\UploadRules;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreAssignmentRequest extends FormRequest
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
            'exam' => ['required', Rule::enum(Exam::class)],
            'title' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:5000'],
            'attachment' => ['nullable', ...UploadRules::for('assignment')],
            'due_at' => ['required', 'date_format:Y-m-d\TH:i', 'after:now'],
            'total_marks' => ['required', 'integer', 'between:1,999'],
            'allow_late' => ['required', 'boolean'],
        ];
    }
}

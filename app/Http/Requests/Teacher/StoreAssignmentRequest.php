<?php

namespace App\Http\Requests\Teacher;

use App\Rules\UploadRules;
use Illuminate\Foundation\Http\FormRequest;

class StoreAssignmentRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:5000'],
            'attachment' => ['nullable', ...UploadRules::for('assignment')],
            'due_at' => ['required', 'date_format:Y-m-d\TH:i', 'after:now'],
            'total_marks' => ['required', 'integer', 'between:1,999'],
            'allow_late' => ['required', 'boolean'],
        ];
    }
}

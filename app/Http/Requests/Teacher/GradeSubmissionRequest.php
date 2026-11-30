<?php

namespace App\Http\Requests\Teacher;

use Illuminate\Foundation\Http\FormRequest;

class GradeSubmissionRequest extends FormRequest
{
    /** Before validation, so its messages never tell anything about a record of someone else. */
    public function authorize(): bool
    {
        return $this->user()->can('grade', $this->route('submission'));
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        $totalMarks = $this->route('submission')->assignment->total_marks;

        return [
            'marks' => ['required', 'numeric', 'decimal:0,2', "between:0,{$totalMarks}"],
            'feedback' => ['nullable', 'string', 'max:2000'],
        ];
    }
}

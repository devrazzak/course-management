<?php

namespace App\Http\Requests\Student;

use App\Rules\UploadRules;
use Illuminate\Foundation\Http\FormRequest;

class StoreSubmissionRequest extends FormRequest
{
    /** Before validation, so its messages never tell anything about a record of someone else. */
    public function authorize(): bool
    {
        return $this->user()->can('submit', $this->route('assignment'));
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'file' => ['required', ...UploadRules::for('submission')],
        ];
    }
}

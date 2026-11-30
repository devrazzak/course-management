<?php

namespace App\Http\Requests\Student;

use App\Rules\UploadRules;
use Illuminate\Foundation\Http\FormRequest;

class StoreSubmissionRequest extends FormRequest
{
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

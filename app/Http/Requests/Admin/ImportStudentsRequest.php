<?php

namespace App\Http\Requests\Admin;

use App\Models\Batch;
use App\Rules\UploadRules;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ImportStudentsRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'batch_id' => ['required', Rule::exists(Batch::class, 'id')],
            'file' => ['required', ...UploadRules::for('student_csv')],
        ];
    }
}

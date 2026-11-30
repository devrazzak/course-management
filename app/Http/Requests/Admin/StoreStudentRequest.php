<?php

namespace App\Http\Requests\Admin;

use App\Models\Batch;
use App\Rules\AccountRules;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreStudentRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            ...AccountRules::identity(),
            'batch_id' => ['required', Rule::exists(Batch::class, 'id')],
        ];
    }
}

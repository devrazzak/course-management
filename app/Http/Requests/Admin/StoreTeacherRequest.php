<?php

namespace App\Http\Requests\Admin;

use App\Rules\AccountRules;
use Illuminate\Foundation\Http\FormRequest;

class StoreTeacherRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            ...AccountRules::identity(),
            'designation' => ['required', 'string', 'max:50'],
        ];
    }
}

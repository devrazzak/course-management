<?php

namespace App\Http\Requests\Auth;

use App\Rules\AccountRules;
use Illuminate\Foundation\Http\FormRequest;

class UpdateProfileRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'email' => AccountRules::email($this->user()->role, $this->user()),
        ];
    }
}

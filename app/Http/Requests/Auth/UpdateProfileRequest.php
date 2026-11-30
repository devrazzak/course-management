<?php

namespace App\Http\Requests\Auth;

use App\Rules\AccountRules;
use Illuminate\Foundation\Http\FormRequest;

class UpdateProfileRequest extends FormRequest
{
    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ['phone.regex' => 'Write the phone number with digits only, such as 01712345678 or +880 1712-345678.'];
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'email' => AccountRules::email($this->user()->role, $this->user()),
            'phone' => ['nullable', 'string', 'max:20', 'regex:/^\+?[0-9 -]{6,19}$/D'],
        ];
    }
}

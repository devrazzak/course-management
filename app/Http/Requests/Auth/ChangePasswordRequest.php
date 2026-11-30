<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

class ChangePasswordRequest extends FormRequest
{
    /** Only for the default password; a normal change goes through the profile and needs the current password. */
    public function authorize(): bool
    {
        return $this->user()->must_change_password;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'password' => [
                'required',
                'confirmed',
                Password::defaults(),
                Rule::notIn([$this->user()->university_id]),
            ],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ['password.not_in' => 'Choose a password that is different from your university ID.'];
    }
}

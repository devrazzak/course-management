<?php

namespace App\Http\Requests\Auth;

use App\Rules\PasswordRules;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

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
            'password' => [...PasswordRules::base(), Rule::notIn([$this->user()->university_id])],
        ];
    }
}

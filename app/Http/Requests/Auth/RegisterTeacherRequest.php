<?php

namespace App\Http\Requests\Auth;

use App\Enums\UserRole;
use App\Rules\AccountRules;
use App\Rules\PasswordRules;
use Illuminate\Foundation\Http\FormRequest;

class RegisterTeacherRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            ...AccountRules::identity(UserRole::Teacher),
            'designation' => ['required', 'string', 'max:50'],
            'password' => [...PasswordRules::base(), 'different:university_id'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return ['university_id' => 'teacher ID'];
    }
}

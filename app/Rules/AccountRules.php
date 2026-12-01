<?php

namespace App\Rules;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Validation\Rule;

/** The fields every teacher and student account shares, however it is created. */
class AccountRules
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public static function identity(UserRole $role, ?User $user = null): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'email' => self::email($role, $user),
            // Without "@" an ID can never be mistaken for an email at login
            'university_id' => [
                'required',
                'string',
                'max:20',
                'regex:/^[A-Za-z0-9-]+$/D',
                Rule::unique(User::class)->ignore($user),
            ],
        ];
    }

    /**
     * Students log in with their university ID, so only they can do without an email.
     *
     * @return array<int, mixed>
     */
    public static function email(UserRole $role, ?User $user = null): array
    {
        return [
            $role === UserRole::Student ? 'nullable' : 'required',
            'email',
            'max:100',
            Rule::unique(User::class)->ignore($user),
        ];
    }
}

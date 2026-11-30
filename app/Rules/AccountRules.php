<?php

namespace App\Rules;

use App\Models\User;
use Illuminate\Validation\Rule;

/** The fields every teacher and student account shares, however it is created. */
class AccountRules
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public static function identity(): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:100', Rule::unique(User::class)],
            // Without "@" an ID can never be mistaken for an email at login
            'university_id' => ['required', 'string', 'max:20', 'regex:/^[A-Za-z0-9-]+$/D', Rule::unique(User::class)],
        ];
    }
}

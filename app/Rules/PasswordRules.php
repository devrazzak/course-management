<?php

namespace App\Rules;

use Illuminate\Validation\Rules\Password;

class PasswordRules
{
    /**
     * The length and confirmation every new password needs. Each request adds its own university ID check.
     *
     * @return array<int, mixed>
     */
    public static function base(): array
    {
        // bcrypt ignores the bytes after 72
        return ['required', 'confirmed', Password::min(8)->max(72)];
    }
}

<?php

namespace App\Services;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthService
{
    /**
     * Find the active user for a login (email or university ID) and password.
     *
     * @throws ValidationException
     */
    public function authenticate(string $login, string $password): User
    {
        $user = User::query()->where('email', $login)->orWhere('university_id', $login)->first();

        if (! $user || ! Hash::check($password, $user->password)) {
            throw ValidationException::withMessages(['login' => 'These credentials do not match our records.']);
        }

        if ($user->status === UserStatus::Pending) {
            throw ValidationException::withMessages(['login' => 'Your account is waiting for admin approval.']);
        }

        if ($user->status !== UserStatus::Active) {
            throw ValidationException::withMessages(['login' => 'Your account is not active.']);
        }

        return $user;
    }

    /**
     * @param  array{name: string, email: string, university_id: string, designation: string, password: string}  $data
     */
    public function registerTeacher(array $data): User
    {
        return User::query()->create([
            ...$data,
            'role' => UserRole::Teacher,
            'status' => UserStatus::Pending,
            'must_change_password' => false,
        ]);
    }

    /**
     * @param  array{name: string, email?: ?string}  $data
     */
    public function updateProfile(User $user, array $data): void
    {
        $user->update($data);
    }

    public function changePassword(User $user, string $password): void
    {
        $user->update(['password' => $password, 'must_change_password' => false]);
    }
}

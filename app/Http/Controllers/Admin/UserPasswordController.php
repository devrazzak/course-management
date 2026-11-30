<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\UserService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class UserPasswordController extends Controller
{
    public function reset(User $user, UserService $userService): RedirectResponse
    {
        Gate::authorize('resetPassword', $user);

        $userService->resetPassword($user);

        return back()->with('success', "The password of {$user->name} is now the university ID.");
    }
}

<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\ChangePasswordRequest;
use App\Services\AuthService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/** Replaces the default password at first login. */
class ChangePasswordController extends Controller
{
    public function edit(Request $request): Response|RedirectResponse
    {
        if (! $request->user()->must_change_password) {
            return redirect()->route('home');
        }

        return Inertia::render('auth/change-password');
    }

    public function update(ChangePasswordRequest $request, AuthService $authService): RedirectResponse
    {
        $authService->changePassword($request->user(), $request->validated('password'));

        return redirect()->route('home')->with('success', 'Password changed.');
    }
}

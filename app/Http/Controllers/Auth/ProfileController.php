<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\UpdatePasswordRequest;
use App\Http\Requests\Auth\UpdateProfileRequest;
use App\Services\AuthService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function edit(Request $request): Response
    {
        return Inertia::render('profile/edit', [
            'profile' => $request->user()->only(['name', 'email']),
        ]);
    }

    public function update(UpdateProfileRequest $request, AuthService $authService): RedirectResponse
    {
        $authService->updateProfile($request->user(), $request->validated());

        return back()->with('success', 'Profile saved.');
    }

    public function updatePassword(UpdatePasswordRequest $request, AuthService $authService): RedirectResponse
    {
        $authService->changePassword($request->user(), $request->validated('password'));

        return back()->with('success', 'Password changed.');
    }
}

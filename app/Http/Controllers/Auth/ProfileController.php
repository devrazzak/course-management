<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\UpdatePasswordRequest;
use App\Http\Requests\Auth\UpdatePhotoRequest;
use App\Http\Requests\Auth\UpdateProfileRequest;
use App\Models\User;
use App\Rules\UploadRules;
use App\Services\AuthService;
use App\Services\ProfileService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ProfileController extends Controller
{
    public function edit(Request $request): Response
    {
        return Inertia::render('profile/edit', [
            'profile' => $request->user()->only(['name', 'email', 'phone']),
            'photoLimits' => UploadRules::limits('avatar'),
        ]);
    }

    public function editPassword(): Response
    {
        return Inertia::render('profile/password');
    }

    public function updatePhoto(UpdatePhotoRequest $request, ProfileService $profileService): RedirectResponse
    {
        $profileService->updatePhoto($request->user(), $request->file('photo'));

        return back()->with('success', 'Profile picture saved.');
    }

    public function photo(User $user): StreamedResponse
    {
        Gate::authorize('viewPhoto', $user);
        abort_if($user->avatar_path === null, HttpResponse::HTTP_NOT_FOUND);

        return Storage::disk('local')->response($user->avatar_path);
    }

    public function update(UpdateProfileRequest $request, ProfileService $profileService): RedirectResponse
    {
        $profileService->update($request->user(), $request->validated());

        return back()->with('success', 'Profile saved.');
    }

    public function updatePassword(UpdatePasswordRequest $request, AuthService $authService): RedirectResponse
    {
        $authService->changePassword($request->user(), $request->validated('password'));

        return back()->with('success', 'Password changed.');
    }
}

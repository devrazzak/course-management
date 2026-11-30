<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\RejectTeacherRequest;
use App\Models\User;
use App\Services\UserService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class UserStatusController extends Controller
{
    public function __construct(private readonly UserService $userService) {}

    public function approve(User $user): RedirectResponse
    {
        Gate::authorize('review', $user);

        $this->userService->setStatus($user, UserStatus::Active);

        return back()->with('success', "{$user->name} was approved.");
    }

    public function reject(RejectTeacherRequest $request, User $user): RedirectResponse
    {
        Gate::authorize('review', $user);

        $this->userService->reject($user, $request->validated('reject_reason'));

        return back()->with('success', "{$user->name} was rejected.");
    }

    public function enable(User $user): RedirectResponse
    {
        Gate::authorize('enable', $user);

        $this->userService->setStatus($user, UserStatus::Active);

        return back()->with('success', "{$user->name} was enabled.");
    }

    public function disable(User $user): RedirectResponse
    {
        Gate::authorize('disable', $user);

        $this->userService->setStatus($user, UserStatus::Disabled);

        return back()->with('success', "{$user->name} was disabled.");
    }
}

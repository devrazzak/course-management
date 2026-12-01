<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ListUsersRequest;
use App\Http\Requests\Admin\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Rules\UploadRules;
use App\Services\BatchService;
use App\Services\UserService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(ListUsersRequest $request, UserService $userService, BatchService $batchService): Response
    {
        Gate::authorize('viewAny', User::class);

        return Inertia::render('admin/users/index', [
            'users' => UserResource::collection($userService->paginate($request->validated())),
            'filters' => $request->safe(['search', 'role', 'status']),
            'roles' => UserRole::options(),
            'statuses' => UserStatus::options(),
            'batches' => $batchService->options(),
            'csvLimits' => UploadRules::limits('student_csv'),
            'importResult' => $request->session()->get('import_result'),
        ]);
    }

    public function update(UpdateUserRequest $request, User $user, UserService $userService): RedirectResponse
    {
        Gate::authorize('update', $user);

        $userService->update($user, $request->validated());

        return back()->with('success', "The account of {$user->name} was updated.");
    }

    public function destroy(Request $request, User $user, UserService $userService): RedirectResponse
    {
        Gate::authorize('delete', $user);

        $userService->delete($user, $request->user());

        return back()->with('success', "{$user->name} was deleted.");
    }
}

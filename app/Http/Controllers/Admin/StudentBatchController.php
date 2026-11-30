<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateStudentBatchRequest;
use App\Models\User;
use App\Services\UserService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class StudentBatchController extends Controller
{
    public function update(UpdateStudentBatchRequest $request, User $user, UserService $userService): RedirectResponse
    {
        Gate::authorize('changeBatch', $user);

        $userService->changeBatch($user, $request->integer('batch_id'));

        return back()->with('success', "The batch of {$user->name} was changed.");
    }
}

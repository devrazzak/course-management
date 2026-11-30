<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreStudentRequest;
use App\Models\User;
use App\Services\UserService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class StudentController extends Controller
{
    public function store(StoreStudentRequest $request, UserService $userService): RedirectResponse
    {
        Gate::authorize('create', User::class);

        $userService->createStudent($request->validated());

        return redirect()->route('admin.users.index')
            ->with('success', 'Student added. The default password is the university ID.');
    }
}

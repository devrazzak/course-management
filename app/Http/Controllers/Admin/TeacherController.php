<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreTeacherRequest;
use App\Models\User;
use App\Services\UserService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class TeacherController extends Controller
{
    public function create(): Response
    {
        Gate::authorize('create', User::class);

        return Inertia::render('admin/teachers/create');
    }

    public function store(StoreTeacherRequest $request, UserService $userService): RedirectResponse
    {
        Gate::authorize('create', User::class);

        $userService->createTeacher($request->validated());

        return redirect()->route('admin.users.index')
            ->with('success', 'Teacher added. The default password is the university ID.');
    }
}

<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreStudentRequest;
use App\Models\User;
use App\Services\BatchService;
use App\Services\UserService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class StudentController extends Controller
{
    public function create(BatchService $batchService): Response
    {
        Gate::authorize('create', User::class);

        return Inertia::render('admin/students/create', [
            'batches' => $batchService->options(),
        ]);
    }

    public function store(StoreStudentRequest $request, UserService $userService): RedirectResponse
    {
        Gate::authorize('create', User::class);

        $userService->createStudent($request->validated());

        return redirect()->route('admin.users.index')
            ->with('success', 'Student added. The default password is the university ID.');
    }
}

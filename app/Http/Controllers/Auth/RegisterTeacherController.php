<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterTeacherRequest;
use App\Services\AuthService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class RegisterTeacherController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('auth/register-teacher');
    }

    public function store(RegisterTeacherRequest $request, AuthService $authService): RedirectResponse
    {
        $authService->registerTeacher($request->validated());

        return redirect()->route('login')
            ->with('success', 'Registration received. You can log in after an admin approves your account.');
    }
}

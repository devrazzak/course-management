<?php

use App\Http\Controllers\Auth\ProfileController;
use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

require __DIR__.'/auth.php';

Route::middleware(['auth', 'active', 'password.changed'])->group(function (): void {
    Route::get('/', HomeController::class)->name('home');

    Route::get('profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::put('profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::get('users/{user}/photo', [ProfileController::class, 'photo'])->name('users.photo');
    Route::post('profile/photo', [ProfileController::class, 'updatePhoto'])->name('profile.photo.update');
    Route::get('profile/password', [ProfileController::class, 'editPassword'])->name('profile.password.edit');
    Route::put('profile/password', [ProfileController::class, 'updatePassword'])->name('profile.password.update');

    foreach (['admin', 'teacher', 'student'] as $role) {
        Route::middleware("role:{$role}")
            ->prefix($role)
            ->name("{$role}.")
            ->group(__DIR__."/{$role}.php");
    }

    // The admin can do everything a teacher does with a subject, on the same pages
    Route::middleware('role:teacher,admin')
        ->prefix('teacher')
        ->name('teacher.')
        ->group(__DIR__.'/teaching.php');
});

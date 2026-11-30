<?php

use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

require __DIR__.'/auth.php';

Route::middleware(['auth', 'active', 'password.changed'])->group(function (): void {
    Route::get('/', HomeController::class)->name('home');

    foreach (['admin', 'teacher', 'student'] as $role) {
        Route::middleware("role:{$role}")
            ->prefix($role)
            ->name("{$role}.")
            ->group(__DIR__."/{$role}.php");
    }
});

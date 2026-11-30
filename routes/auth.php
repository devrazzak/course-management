<?php

use App\Http\Controllers\Auth\ChangePasswordController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterTeacherController;
use Illuminate\Support\Facades\Route;

Route::middleware('guest')->group(function (): void {
    Route::get('login', [LoginController::class, 'create'])->name('login');
    Route::post('login', [LoginController::class, 'store'])->middleware('throttle:login')->name('login.store');

    Route::get('register', [RegisterTeacherController::class, 'create'])->name('register');
    Route::post('register', [RegisterTeacherController::class, 'store'])->name('register.store');
});

Route::middleware('auth')->group(function (): void {
    Route::post('logout', [LoginController::class, 'destroy'])->name('logout');

    Route::middleware('active')->group(function (): void {
        Route::get('change-password', [ChangePasswordController::class, 'edit'])->name('change-password.edit');
        Route::put('change-password', [ChangePasswordController::class, 'update'])->name('change-password.update');
    });
});

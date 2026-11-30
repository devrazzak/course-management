<?php

use App\Http\Controllers\Admin\BatchController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\Admin\StudentBatchController;
use App\Http\Controllers\Admin\StudentController;
use App\Http\Controllers\Admin\StudentImportController;
use App\Http\Controllers\Admin\TeacherController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\UserPasswordController;
use App\Http\Controllers\Admin\UserStatusController;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class)->name('dashboard');

Route::get('users', [UserController::class, 'index'])->name('users.index');

Route::controller(UserStatusController::class)->prefix('users/{user}')->name('users.')->group(function (): void {
    Route::patch('approve', 'approve')->name('approve');
    Route::patch('reject', 'reject')->name('reject');
    Route::patch('enable', 'enable')->name('enable');
    Route::patch('disable', 'disable')->name('disable');
});

Route::patch('users/{user}/reset-password', [UserPasswordController::class, 'reset'])->name('users.reset-password');
Route::patch('users/{user}/batch', [StudentBatchController::class, 'update'])->name('users.batch.update');

Route::resource('teachers', TeacherController::class)->only(['create', 'store']);
Route::resource('students', StudentController::class)->only(['create', 'store']);

Route::get('students/import', [StudentImportController::class, 'create'])->name('students.import.create');
Route::post('students/import', [StudentImportController::class, 'store'])->name('students.import.store');

Route::resource('batches', BatchController::class)->only(['index', 'store', 'show', 'destroy']);

Route::get('reports', [ReportController::class, 'index'])->name('reports.index');
Route::get('reports/export', [ReportController::class, 'export'])->name('reports.export');

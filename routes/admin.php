<?php

use App\Http\Controllers\Admin\BatchController;
use App\Http\Controllers\Admin\BatchReportController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\Admin\StudentBatchController;
use App\Http\Controllers\Admin\StudentController;
use App\Http\Controllers\Admin\StudentImportController;
use App\Http\Controllers\Admin\TeacherController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\UserPasswordController;
use App\Http\Controllers\Admin\UserStatusController;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class)->name('dashboard');

Route::resource('users', UserController::class)->only(['index', 'destroy']);

Route::controller(UserStatusController::class)->prefix('users/{user}')->name('users.')->group(function (): void {
    Route::patch('approve', 'approve')->name('approve');
    Route::patch('reject', 'reject')->name('reject');
    Route::patch('enable', 'enable')->name('enable');
    Route::patch('disable', 'disable')->name('disable');
});

Route::patch('users/{user}/reset-password', [UserPasswordController::class, 'reset'])->name('users.reset-password');
Route::patch('users/{user}/batch', [StudentBatchController::class, 'update'])->name('users.batch.update');

Route::post('teachers', [TeacherController::class, 'store'])->name('teachers.store');
Route::post('students', [StudentController::class, 'store'])->name('students.store');
Route::post('students/import', [StudentImportController::class, 'store'])->name('students.import.store');

// The forms are dialogs on the users page; these keep old links working
foreach (['teachers/create', 'students/create', 'students/import'] as $oldPage) {
    Route::get($oldPage, fn (): RedirectResponse => redirect()->route('admin.users.index'));
}

Route::resource('batches', BatchController::class)->only(['index', 'store', 'show', 'destroy']);
Route::get('batches/{batch}/archived-subjects', [BatchController::class, 'archivedSubjects'])
    ->name('batches.archived-subjects');

Route::get('reports', [ReportController::class, 'index'])->name('reports.index');
Route::get('reports/export', [ReportController::class, 'export'])->name('reports.export');
Route::controller(BatchReportController::class)->prefix('reports/batches/{batch}')->name('reports.batches.')
    ->group(function (): void {
        Route::get('/', 'show')->name('show');
        Route::get('export', 'export')->name('export');
    });

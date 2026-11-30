<?php

use App\Http\Controllers\Student\AssignmentController;
use App\Http\Controllers\Student\DashboardController;
use App\Http\Controllers\Student\LectureController;
use App\Http\Controllers\Student\SubjectController;
use App\Http\Controllers\Student\SubmissionController;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class)->name('dashboard');

Route::resource('subjects', SubjectController::class)->only(['index', 'show']);

Route::get('lectures/{lecture}/download', [LectureController::class, 'download'])->name('lectures.download');

Route::get('assignments/{assignment}', [AssignmentController::class, 'show'])->name('assignments.show');
Route::get('assignments/{assignment}/attachment', [AssignmentController::class, 'attachment'])
    ->name('assignments.attachment');

Route::post('assignments/{assignment}/submission', [SubmissionController::class, 'store'])
    ->name('assignments.submission.store');
Route::get('submissions/{submission}/download', [SubmissionController::class, 'download'])
    ->name('submissions.download');

<?php

use App\Http\Controllers\Teacher\ArchivedSubjectController;
use App\Http\Controllers\Teacher\AssignmentListController;
use App\Http\Controllers\Teacher\BatchController;
use App\Http\Controllers\Teacher\DashboardController;
use App\Http\Controllers\Teacher\SubjectController;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class)->name('dashboard');
Route::get('assignments', AssignmentListController::class)->name('assignments.index');

Route::resource('batches', BatchController::class)->only(['index', 'store', 'show', 'destroy']);
Route::get('batches/{batch}/archived-subjects', [BatchController::class, 'archivedSubjects'])
    ->name('batches.archived-subjects');

// The admin reaches subjects through the batch page instead of these two lists
Route::get('subjects', [SubjectController::class, 'index'])->name('subjects.index');
Route::get('subjects/archived', [ArchivedSubjectController::class, 'index'])->name('subjects.archived');

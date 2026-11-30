<?php

use App\Http\Controllers\Teacher\ArchivedSubjectController;
use App\Http\Controllers\Teacher\AssignmentController;
use App\Http\Controllers\Teacher\AssignmentDeadlineController;
use App\Http\Controllers\Teacher\BatchController;
use App\Http\Controllers\Teacher\DashboardController;
use App\Http\Controllers\Teacher\LectureController;
use App\Http\Controllers\Teacher\SubjectController;
use App\Http\Controllers\Teacher\SubmissionController;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class)->name('dashboard');

Route::resource('batches', BatchController::class)->only(['index', 'store', 'show', 'destroy']);

Route::controller(ArchivedSubjectController::class)->name('subjects.')->group(function (): void {
    Route::get('subjects/archived', 'index')->name('archived');
    Route::patch('subjects/{subject}/archive', 'archive')->name('archive');
    Route::patch('subjects/{subject}/restore', 'restore')->name('restore');
});
// The form is a dialog on the subjects page; this keeps old links working
Route::get('subjects/create', fn (): RedirectResponse => redirect()->route('teacher.subjects.index'));
Route::resource('subjects', SubjectController::class)->except('create');

Route::resource('subjects.lectures', LectureController::class)->shallow()->except(['index', 'show']);
Route::get('lectures/{lecture}/download', [LectureController::class, 'download'])->name('lectures.download');

Route::resource('subjects.assignments', AssignmentController::class)->shallow()->except('index');
Route::patch('assignments/{assignment}/deadline', [AssignmentDeadlineController::class, 'update'])
    ->name('assignments.deadline.update');
Route::get('assignments/{assignment}/attachment', [AssignmentController::class, 'attachment'])
    ->name('assignments.attachment');
Route::delete('assignments/{assignment}/attachment', [AssignmentController::class, 'removeAttachment'])
    ->name('assignments.remove-attachment');

Route::get('submissions/{submission}/download', [SubmissionController::class, 'download'])
    ->name('submissions.download');
Route::patch('submissions/{submission}/grade', [SubmissionController::class, 'grade'])->name('submissions.grade');

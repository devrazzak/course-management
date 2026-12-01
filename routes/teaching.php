<?php

use App\Http\Controllers\Teacher\ArchivedSubjectController;
use App\Http\Controllers\Teacher\AssignmentController;
use App\Http\Controllers\Teacher\AssignmentDeadlineController;
use App\Http\Controllers\Teacher\LectureController;
use App\Http\Controllers\Teacher\SubjectController;
use App\Http\Controllers\Teacher\SubmissionController;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Route;

/* Subjects and everything inside them, for teachers and the admin. */

Route::controller(ArchivedSubjectController::class)->name('subjects.')->group(function (): void {
    Route::patch('subjects/{subject}/archive', 'archive')->name('archive');
    Route::patch('subjects/{subject}/restore', 'restore')->name('restore');
});
// The form is a dialog on the subjects page; this keeps old links working
Route::get('subjects/create', fn (): RedirectResponse => redirect()->route('teacher.subjects.index'));
Route::resource('subjects', SubjectController::class)->except(['index', 'create']);

Route::resource('subjects.lectures', LectureController::class)->shallow()->except(['index', 'show']);
Route::get('lectures/{lecture}/download', [LectureController::class, 'download'])->name('lectures.download');
Route::get('lectures/{lecture}/view', [LectureController::class, 'view'])->name('lectures.view');

Route::resource('subjects.assignments', AssignmentController::class)->shallow()->except('index');
Route::patch('assignments/{assignment}/deadline', [AssignmentDeadlineController::class, 'update'])
    ->name('assignments.deadline.update');
Route::get('assignments/{assignment}/attachment', [AssignmentController::class, 'attachment'])
    ->name('assignments.attachment');
Route::get('assignments/{assignment}/attachment/view', [AssignmentController::class, 'viewAttachment'])
    ->name('assignments.attachment.view');
Route::delete('assignments/{assignment}/attachment', [AssignmentController::class, 'removeAttachment'])
    ->name('assignments.remove-attachment');

Route::get('submissions/{submission}/download', [SubmissionController::class, 'download'])
    ->name('submissions.download');
Route::get('submissions/{submission}/view', [SubmissionController::class, 'view'])->name('submissions.view');
Route::patch('submissions/{submission}/grade', [SubmissionController::class, 'grade'])->name('submissions.grade');

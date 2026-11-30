<?php

use App\Http\Controllers\Teacher\ArchivedSubjectController;
use App\Http\Controllers\Teacher\BatchController;
use App\Http\Controllers\Teacher\LectureController;
use App\Http\Controllers\Teacher\SubjectController;
use Illuminate\Support\Facades\Route;

Route::inertia('dashboard', 'teacher/dashboard')->name('dashboard');

Route::resource('batches', BatchController::class)->only(['index', 'store', 'show', 'destroy']);

Route::controller(ArchivedSubjectController::class)->name('subjects.')->group(function (): void {
    Route::get('subjects/archived', 'index')->name('archived');
    Route::patch('subjects/{subject}/archive', 'archive')->name('archive');
    Route::patch('subjects/{subject}/restore', 'restore')->name('restore');
});
Route::resource('subjects', SubjectController::class)->except('destroy');

Route::resource('subjects.lectures', LectureController::class)->shallow()->except(['index', 'show']);
Route::get('lectures/{lecture}/download', [LectureController::class, 'download'])->name('lectures.download');

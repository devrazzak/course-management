<?php

use App\Http\Controllers\Teacher\BatchController;
use Illuminate\Support\Facades\Route;

Route::inertia('dashboard', 'teacher/dashboard')->name('dashboard');

Route::resource('batches', BatchController::class)->only(['index', 'store', 'show', 'destroy']);

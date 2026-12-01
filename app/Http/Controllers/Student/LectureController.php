<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Models\Lecture;
use App\Support\PdfFile;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class LectureController extends Controller
{
    public function download(Lecture $lecture): StreamedResponse
    {
        Gate::authorize('view', $lecture);

        return Storage::disk('local')->download($lecture->file_path, $lecture->download_name);
    }

    public function view(Lecture $lecture): StreamedResponse
    {
        Gate::authorize('view', $lecture);

        return PdfFile::inline($lecture->file_path, $lecture->download_name);
    }
}

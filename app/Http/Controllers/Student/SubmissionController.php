<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Http\Requests\Student\StoreSubmissionRequest;
use App\Models\Assignment;
use App\Models\Submission;
use App\Services\SubmissionService;
use App\Support\PdfFile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class SubmissionController extends Controller
{
    public function store(
        StoreSubmissionRequest $request,
        Assignment $assignment,
        SubmissionService $submissionService,
    ): RedirectResponse {
        Gate::authorize('submit', $assignment);

        $submissionService->submit($assignment, $request->user(), $request->file('file'));

        return back()->with('success', 'Your work was submitted.');
    }

    public function download(Submission $submission): StreamedResponse
    {
        Gate::authorize('view', $submission);

        return Storage::disk('local')->download($submission->file_path, $submission->download_name);
    }

    public function view(Submission $submission): StreamedResponse
    {
        Gate::authorize('view', $submission);

        return PdfFile::inline($submission->file_path, $submission->download_name);
    }
}

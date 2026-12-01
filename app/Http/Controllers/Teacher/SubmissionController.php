<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Http\Requests\Teacher\GradeSubmissionRequest;
use App\Models\Submission;
use App\Services\SubmissionService;
use App\Support\PdfFile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class SubmissionController extends Controller
{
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

    public function grade(
        GradeSubmissionRequest $request,
        Submission $submission,
        SubmissionService $submissionService,
    ): RedirectResponse {
        Gate::authorize('grade', $submission);

        $submissionService->grade($submission, $request->float('marks'), $request->validated('feedback'));

        return back()->with('success', 'Marks saved.');
    }
}

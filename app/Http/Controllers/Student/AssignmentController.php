<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Http\Resources\AssignmentResource;
use App\Http\Resources\SubjectResource;
use App\Http\Resources\SubmissionResource;
use App\Models\Assignment;
use App\Rules\UploadRules;
use App\Services\SubmissionService;
use App\Support\PdfFile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AssignmentController extends Controller
{
    public function show(Request $request, Assignment $assignment, SubmissionService $submissionService): Response
    {
        Gate::authorize('view', $assignment);

        $submission = $submissionService->findForStudent($assignment, $request->user());

        return Inertia::render('student/assignments/show', [
            'subject' => SubjectResource::make($assignment->subject->load(['batch', 'teacher'])),
            'assignment' => AssignmentResource::make($assignment),
            'submission' => $submission ? SubmissionResource::make($submission) : null,
            'blockReason' => $submissionService->blockReason($assignment, $submission),
            'limits' => UploadRules::limits('submission'),
        ]);
    }

    public function attachment(Assignment $assignment): StreamedResponse
    {
        Gate::authorize('view', $assignment);
        abort_if($assignment->attachment_path === null, HttpResponse::HTTP_NOT_FOUND);

        return Storage::disk('local')->download($assignment->attachment_path, $assignment->attachment_name);
    }

    public function viewAttachment(Assignment $assignment): StreamedResponse
    {
        Gate::authorize('view', $assignment);
        abort_if($assignment->attachment_path === null, HttpResponse::HTTP_NOT_FOUND);

        return PdfFile::inline($assignment->attachment_path, $assignment->attachment_name);
    }
}

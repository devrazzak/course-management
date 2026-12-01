<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListBySemesterRequest;
use App\Http\Resources\AssignmentResource;
use App\Http\Resources\StudentAssignmentResource;
use App\Http\Resources\SubjectResource;
use App\Http\Resources\SubmissionResource;
use App\Models\Assignment;
use App\Models\Subject;
use App\Rules\UploadRules;
use App\Services\AssignmentService;
use App\Services\SubjectService;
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
    /** The assignments of every subject in one semester, what is still to submit first. */
    public function index(
        ListBySemesterRequest $request,
        SubjectService $subjectService,
        AssignmentService $assignmentService,
    ): Response {
        Gate::authorize('viewAny', Subject::class);

        $student = $request->user();
        ['semesters' => $semesters, 'semester' => $semester] = $subjectService
            ->semestersOfStudent($student, $request->validated('semester'));

        return Inertia::render('student/assignments/index', [
            'semesters' => $semesters,
            'semester' => $semester?->key(),
            'assignments' => StudentAssignmentResource::collection(
                $assignmentService->listForStudentBySemester($student, $semester),
            ),
        ]);
    }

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

<?php

namespace App\Http\Controllers\Teacher;

use App\Enums\Exam;
use App\Http\Controllers\Controller;
use App\Http\Requests\Teacher\StoreAssignmentRequest;
use App\Http\Requests\Teacher\UpdateAssignmentRequest;
use App\Http\Resources\AssignmentResource;
use App\Http\Resources\RosterResource;
use App\Http\Resources\SubjectResource;
use App\Models\Assignment;
use App\Models\Subject;
use App\Rules\UploadRules;
use App\Services\AssignmentService;
use App\Services\SubmissionService;
use App\Support\PdfFile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AssignmentController extends Controller
{
    public function __construct(private readonly AssignmentService $assignmentService) {}

    /**
     * The form is a dialog on the subject page; this keeps old links working.
     */
    public function create(Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        return $this->redirectToList($subject->id);
    }

    public function store(StoreAssignmentRequest $request, Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        $this->assignmentService->create(
            $subject,
            $request->safe()->except('attachment'),
            $request->file('attachment'),
        );

        return $this->redirectToList($subject->id)->with('success', 'Assignment created.');
    }

    public function show(Request $request, Assignment $assignment, SubmissionService $submissionService): Response
    {
        Gate::authorize('manage', $assignment);

        return Inertia::render('teacher/assignments/show', [
            'subject' => SubjectResource::make($assignment->subject->load(['batch', 'teacher'])),
            'assignment' => AssignmentResource::make($assignment),
            'roster' => RosterResource::collection($submissionService->roster($assignment)),
            'canDelete' => $request->user()->can('delete', $assignment),
            'exams' => Exam::options(),
            'limits' => UploadRules::limits('assignment'),
        ]);
    }

    /**
     * The form is a dialog on the assignment page; this keeps old links working.
     */
    public function edit(Assignment $assignment): RedirectResponse
    {
        Gate::authorize('manage', $assignment);

        return redirect()->route('teacher.assignments.show', $assignment);
    }

    public function update(UpdateAssignmentRequest $request, Assignment $assignment): RedirectResponse
    {
        Gate::authorize('manage', $assignment);

        $this->assignmentService->update(
            $assignment,
            $request->safe()->except('attachment'),
            $request->file('attachment'),
        );

        return redirect()->route('teacher.assignments.show', $assignment)->with('success', 'Assignment saved.');
    }

    public function destroy(Assignment $assignment): RedirectResponse
    {
        Gate::authorize('delete', $assignment);

        $this->assignmentService->delete($assignment);

        return $this->redirectToList($assignment->subject_id)->with('success', 'Assignment deleted.');
    }

    public function attachment(Assignment $assignment): StreamedResponse
    {
        Gate::authorize('manage', $assignment);
        abort_if($assignment->attachment_path === null, HttpResponse::HTTP_NOT_FOUND);

        return Storage::disk('local')->download($assignment->attachment_path, $assignment->attachment_name);
    }

    public function viewAttachment(Assignment $assignment): StreamedResponse
    {
        Gate::authorize('manage', $assignment);
        abort_if($assignment->attachment_path === null, HttpResponse::HTTP_NOT_FOUND);

        return PdfFile::inline($assignment->attachment_path, $assignment->attachment_name);
    }

    public function removeAttachment(Assignment $assignment): RedirectResponse
    {
        Gate::authorize('manage', $assignment);
        abort_if($assignment->attachment_path === null, HttpResponse::HTTP_NOT_FOUND);

        $this->assignmentService->removeAttachment($assignment);

        return back()->with('success', 'Question file removed.');
    }

    private function redirectToList(int $subjectId): RedirectResponse
    {
        return redirect()->route('teacher.subjects.show', ['subject' => $subjectId, 'tab' => 'assignments']);
    }
}

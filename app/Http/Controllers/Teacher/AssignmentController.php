<?php

namespace App\Http\Controllers\Teacher;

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

    public function create(Subject $subject): Response
    {
        Gate::authorize('manage', $subject);

        return Inertia::render('teacher/assignments/create', [
            'subject' => SubjectResource::make($subject->load(['batch', 'teacher'])),
            'limits' => UploadRules::limits('assignment'),
        ]);
    }

    public function store(StoreAssignmentRequest $request, Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        $assignment = $this->assignmentService->create(
            $subject,
            $request->safe()->except('attachment'),
            $request->file('attachment'),
        );

        return redirect()->route('teacher.assignments.show', $assignment)->with('success', 'Assignment created.');
    }

    public function show(Request $request, Assignment $assignment, SubmissionService $submissionService): Response
    {
        Gate::authorize('manage', $assignment);

        return Inertia::render('teacher/assignments/show', [
            'subject' => SubjectResource::make($assignment->subject->load(['batch', 'teacher'])),
            'assignment' => AssignmentResource::make($assignment),
            'roster' => RosterResource::collection($submissionService->roster($assignment)),
            'canDelete' => $request->user()->can('delete', $assignment),
        ]);
    }

    public function edit(Assignment $assignment): Response
    {
        Gate::authorize('manage', $assignment);

        return Inertia::render('teacher/assignments/edit', [
            'subject' => SubjectResource::make($assignment->subject->load(['batch', 'teacher'])),
            'assignment' => AssignmentResource::make($assignment),
            'limits' => UploadRules::limits('assignment'),
        ]);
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

        return redirect()->route('teacher.subjects.show', $assignment->subject_id)
            ->with('success', 'Assignment deleted.');
    }

    public function attachment(Assignment $assignment): StreamedResponse
    {
        Gate::authorize('manage', $assignment);
        abort_if($assignment->attachment_path === null, HttpResponse::HTTP_NOT_FOUND);

        return Storage::disk('local')->download($assignment->attachment_path, $assignment->attachment_name);
    }
}

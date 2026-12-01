<?php

namespace App\Http\Controllers\Teacher;

use App\Enums\Exam;
use App\Enums\Term;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\ListBySemesterRequest;
use App\Http\Requests\Teacher\StoreSubjectRequest;
use App\Http\Requests\Teacher\UpdateSubjectRequest;
use App\Http\Resources\AssignmentResource;
use App\Http\Resources\LectureResource;
use App\Http\Resources\SubjectResource;
use App\Models\Subject;
use App\Rules\UploadRules;
use App\Services\AssignmentService;
use App\Services\BatchService;
use App\Services\LectureService;
use App\Services\SubjectService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class SubjectController extends Controller
{
    public function __construct(private readonly SubjectService $subjectService) {}

    public function index(ListBySemesterRequest $request, BatchService $batchService): Response
    {
        Gate::authorize('viewAny', Subject::class);

        $list = $this->subjectService->listForTeacher($request->user(), $request->validated('semester'));

        return Inertia::render('teacher/subjects/index', [
            'semesters' => $list['semesters'],
            'semester' => $list['semester'],
            'subjects' => SubjectResource::collection($list['subjects']),
            'batches' => $batchService->options(),
            'terms' => Term::options(),
        ]);
    }

    public function store(StoreSubjectRequest $request): RedirectResponse
    {
        Gate::authorize('create', Subject::class);

        $subject = $this->subjectService->create($request->teacher(), $request->safe()->except('teacher_id'));

        return redirect()->route('teacher.subjects.show', $subject)->with('success', 'Subject created.');
    }

    public function show(
        Request $request,
        Subject $subject,
        LectureService $lectureService,
        AssignmentService $assignmentService,
    ): Response {
        Gate::authorize('manage', $subject);

        return Inertia::render('teacher/subjects/show', [
            'subject' => SubjectResource::make($subject->load(['batch', 'teacher'])),
            'lectures' => LectureResource::collection($lectureService->listForSubject($subject)),
            'assignments' => AssignmentResource::collection($assignmentService->listForSubject($subject)),
            'canDelete' => $request->user()->can('delete', $subject),
            'terms' => Term::options(),
            'exams' => Exam::options(),
            'nextLectureNumber' => $lectureService->nextNumber($subject),
            'limits' => [
                'lecture' => UploadRules::limits('lecture'),
                'assignment' => UploadRules::limits('assignment'),
            ],
        ]);
    }

    /**
     * The form is a dialog on the subject page; this keeps old links working.
     */
    public function edit(Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        return redirect()->route('teacher.subjects.show', $subject);
    }

    public function update(UpdateSubjectRequest $request, Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        $this->subjectService->update($subject, $request->validated());

        return redirect()->route('teacher.subjects.show', $subject)->with('success', 'Subject saved.');
    }

    public function destroy(Request $request, Subject $subject): RedirectResponse
    {
        Gate::authorize('delete', $subject);

        $this->subjectService->delete($subject);

        // The admin has no subjects page and goes back to the batch
        $list = $request->user()->hasRole(UserRole::Admin)
            ? route('admin.batches.show', ['batch' => $subject->batch_id, 'tab' => 'subjects'])
            : route('teacher.subjects.index');

        return redirect($list)->with('success', 'Subject deleted.');
    }
}

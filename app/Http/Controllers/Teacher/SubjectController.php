<?php

namespace App\Http\Controllers\Teacher;

use App\Enums\Term;
use App\Http\Controllers\Controller;
use App\Http\Requests\ListSubjectsRequest;
use App\Http\Requests\Teacher\StoreSubjectRequest;
use App\Http\Requests\Teacher\UpdateSubjectRequest;
use App\Http\Resources\AssignmentResource;
use App\Http\Resources\LectureResource;
use App\Http\Resources\SubjectResource;
use App\Models\Subject;
use App\Services\AssignmentService;
use App\Services\BatchService;
use App\Services\LectureService;
use App\Services\SubjectService;
use App\Support\Semester;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class SubjectController extends Controller
{
    public function __construct(private readonly SubjectService $subjectService) {}

    public function index(ListSubjectsRequest $request): Response
    {
        Gate::authorize('viewAny', Subject::class);

        $list = $this->subjectService->listForTeacher($request->user(), $request->validated('semester'));

        return Inertia::render('teacher/subjects/index', [
            'semesters' => array_map(fn (Semester $semester): array => $semester->toOption(), $list['semesters']),
            'semester' => $list['semester']?->key(),
            'subjects' => SubjectResource::collection($list['subjects']),
        ]);
    }

    public function create(BatchService $batchService): Response
    {
        Gate::authorize('create', Subject::class);

        return Inertia::render('teacher/subjects/create', [
            'batches' => $batchService->options(),
            'terms' => Term::options(),
        ]);
    }

    public function store(StoreSubjectRequest $request): RedirectResponse
    {
        Gate::authorize('create', Subject::class);

        $subject = $this->subjectService->create($request->user(), $request->validated());

        return redirect()->route('teacher.subjects.show', $subject)->with('success', 'Subject created.');
    }

    public function show(
        Subject $subject,
        LectureService $lectureService,
        AssignmentService $assignmentService,
    ): Response {
        Gate::authorize('manage', $subject);

        return Inertia::render('teacher/subjects/show', [
            'subject' => SubjectResource::make($subject->load(['batch', 'teacher'])),
            'lectures' => LectureResource::collection($lectureService->listForSubject($subject)),
            'assignments' => AssignmentResource::collection($assignmentService->listForSubject($subject)),
        ]);
    }

    public function edit(Subject $subject): Response
    {
        Gate::authorize('manage', $subject);

        return Inertia::render('teacher/subjects/edit', [
            'subject' => SubjectResource::make($subject->load(['batch', 'teacher'])),
            'terms' => Term::options(),
        ]);
    }

    public function update(UpdateSubjectRequest $request, Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        $this->subjectService->update($subject, $request->validated());

        return redirect()->route('teacher.subjects.show', $subject)->with('success', 'Subject saved.');
    }
}

<?php

namespace App\Http\Controllers\Student;

use App\Enums\Exam;
use App\Http\Controllers\Controller;
use App\Http\Requests\ListBySemesterRequest;
use App\Http\Resources\LectureResource;
use App\Http\Resources\StudentAssignmentResource;
use App\Http\Resources\SubjectResource;
use App\Models\Subject;
use App\Services\AssignmentService;
use App\Services\LectureService;
use App\Services\SubjectService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class SubjectController extends Controller
{
    public function index(ListBySemesterRequest $request, SubjectService $subjectService): Response
    {
        Gate::authorize('viewAny', Subject::class);

        $list = $subjectService->listForStudent($request->user(), $request->validated('semester'));

        return Inertia::render('student/subjects/index', [
            'semesters' => $list['semesters'],
            'semester' => $list['semester'],
            'subjects' => SubjectResource::collection($list['subjects']),
        ]);
    }

    public function show(
        Request $request,
        Subject $subject,
        LectureService $lectureService,
        AssignmentService $assignmentService,
    ): Response {
        Gate::authorize('view', $subject);

        return Inertia::render('student/subjects/show', [
            'subject' => SubjectResource::make($subject->load(['batch', 'teacher'])),
            'exams' => Exam::options(),
            'lectures' => LectureResource::collection($lectureService->listForSubject($subject)),
            'assignments' => StudentAssignmentResource::collection(
                $assignmentService->listForStudent($subject, $request->user()),
            ),
        ]);
    }
}

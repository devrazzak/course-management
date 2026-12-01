<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListBySemesterRequest;
use App\Http\Resources\AssignmentResource;
use App\Services\AssignmentService;
use App\Services\SubjectService;
use Inertia\Inertia;
use Inertia\Response;

class AssignmentListController extends Controller
{
    /** The assignments of a semester, its closed ones, and every one with work to mark from any semester. */
    public function __invoke(
        ListBySemesterRequest $request,
        SubjectService $subjectService,
        AssignmentService $assignmentService,
    ): Response {
        $teacher = $request->user();
        $perPage = config('course.pagination.per_page');
        ['semesters' => $semesters, 'semester' => $semester] = $subjectService
            ->semestersOfTeacher($teacher, $request->validated('semester'));

        // Each tab pages on its own and its links reopen that tab
        return Inertia::render('teacher/assignments/index', [
            'semesters' => $semesters,
            'semester' => $semester?->key(),
            'assignments' => AssignmentResource::collection(
                $assignmentService->listForTeacher($teacher, $semester)
                    ->paginate($perPage)
                    ->withQueryString()
                    ->appends('tab', 'all'),
            ),
            'closed' => AssignmentResource::collection(
                $assignmentService->closedForTeacher($teacher, $semester)
                    ->paginate($perPage, pageName: 'closed_page')
                    ->withQueryString()
                    ->appends('tab', 'closed'),
            ),
            'toMark' => AssignmentResource::collection(
                $assignmentService->waitingForMarks($teacher)
                    ->paginate($perPage, pageName: 'to_mark_page')
                    ->withQueryString()
                    ->appends('tab', 'to-mark'),
            ),
        ]);
    }
}

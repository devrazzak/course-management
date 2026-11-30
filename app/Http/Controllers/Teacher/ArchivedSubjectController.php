<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Http\Resources\SubjectResource;
use App\Models\Subject;
use App\Services\SubjectService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ArchivedSubjectController extends Controller
{
    public function __construct(private readonly SubjectService $subjectService) {}

    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Subject::class);

        return Inertia::render('teacher/subjects/archived', [
            'subjects' => SubjectResource::collection($this->subjectService->archivedOfTeacher($request->user())),
        ]);
    }

    public function archive(Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        $this->subjectService->setArchived($subject, true);

        return back()->with('success', 'Subject archived. Students no longer see it.');
    }

    public function restore(Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        $this->subjectService->setArchived($subject, false);

        return back()->with('success', 'Subject restored.');
    }
}

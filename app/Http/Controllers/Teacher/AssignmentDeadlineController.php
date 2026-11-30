<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Http\Requests\Teacher\ExtendDeadlineRequest;
use App\Models\Assignment;
use App\Services\AssignmentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class AssignmentDeadlineController extends Controller
{
    public function update(
        ExtendDeadlineRequest $request,
        Assignment $assignment,
        AssignmentService $assignmentService,
    ): RedirectResponse {
        Gate::authorize('manage', $assignment);

        $assignmentService->extendDeadline($assignment, $request->validated('due_at'));

        return back()->with('success', 'Deadline extended.');
    }
}

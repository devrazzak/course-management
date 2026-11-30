<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Http\Resources\AssignmentResource;
use App\Http\Resources\SubjectResource;
use App\Services\DashboardService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request, DashboardService $dashboardService): Response
    {
        $summary = $dashboardService->forTeacher($request->user());

        return Inertia::render('teacher/dashboard', [
            'stats' => $summary['stats'],
            'toGrade' => AssignmentResource::collection($summary['toGrade']),
            'subjects' => SubjectResource::collection($summary['subjects']),
        ]);
    }
}

<?php

namespace App\Http\Controllers\Student;

use App\Http\Controllers\Controller;
use App\Http\Resources\RecentSubmissionResource;
use App\Http\Resources\StudentAssignmentResource;
use App\Http\Resources\SubjectResource;
use App\Services\DashboardService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request, DashboardService $dashboardService): Response
    {
        $summary = $dashboardService->forStudent($request->user());

        return Inertia::render('student/dashboard', [
            'stats' => $summary['stats'],
            'pending' => StudentAssignmentResource::collection($summary['pending']),
            'recentSubmissions' => RecentSubmissionResource::collection($summary['recentSubmissions']),
            'subjects' => SubjectResource::collection($summary['subjects']),
        ]);
    }
}

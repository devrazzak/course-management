<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\BatchResource;
use App\Http\Resources\TeacherLoadResource;
use App\Http\Resources\UserResource;
use App\Services\DashboardService;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(DashboardService $dashboardService): Response
    {
        $summary = $dashboardService->forAdmin();

        return Inertia::render('admin/dashboard', [
            'stats' => $summary['stats'],
            'pendingTeachers' => UserResource::collection($summary['pendingTeachers']),
            'teachers' => TeacherLoadResource::collection($summary['teachers']),
            'batches' => BatchResource::collection($summary['batches']),
        ]);
    }
}

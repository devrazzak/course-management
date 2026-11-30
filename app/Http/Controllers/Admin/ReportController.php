<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListSubjectsRequest;
use App\Http\Resources\SubjectReportResource;
use App\Models\Subject;
use App\Services\ReportExportService;
use App\Services\SubjectService;
use App\Support\Semester;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportController extends Controller
{
    public function __construct(private readonly SubjectService $subjectService) {}

    public function index(ListSubjectsRequest $request): Response
    {
        Gate::authorize('viewReport', Subject::class);

        $list = $this->subjectService->listForReport($request->validated('semester'));

        return Inertia::render('admin/reports/index', [
            'semesters' => array_map(fn (Semester $semester): array => $semester->toOption(), $list['semesters']),
            'semester' => $list['semester']?->key(),
            'subjects' => SubjectReportResource::collection($list['subjects']),
        ]);
    }

    public function export(ListSubjectsRequest $request, ReportExportService $exportService): StreamedResponse
    {
        Gate::authorize('viewReport', Subject::class);

        $list = $this->subjectService->listForReport($request->validated('semester'));
        $csv = $exportService->toCsv($list['subjects']);
        $name = 'subject-report-'.($list['semester']?->key() ?? 'empty').'.csv';

        return response()->streamDownload(fn () => print ($csv), $name, ['Content-Type' => 'text/csv']);
    }
}

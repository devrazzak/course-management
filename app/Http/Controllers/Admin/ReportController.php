<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListBySemesterRequest;
use App\Models\Subject;
use App\Services\ReportExportService;
use App\Services\ReportService;
use App\Services\SubjectService;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportController extends Controller
{
    public function __construct(private readonly SubjectService $subjectService) {}

    public function index(ListBySemesterRequest $request, ReportService $reportService): Response
    {
        Gate::authorize('viewReport', Subject::class);

        $list = $this->subjectService->listForReport($request->validated('semester'));

        return Inertia::render('admin/reports/index', [
            'semesters' => $list['semesters'],
            'semester' => $list['semester'],
            'batches' => $reportService->byBatch($list['subjects']),
        ]);
    }

    public function export(ListBySemesterRequest $request, ReportExportService $exportService): StreamedResponse
    {
        Gate::authorize('viewReport', Subject::class);

        $list = $this->subjectService->listForReport($request->validated('semester'));
        $csv = $exportService->toCsv($list['subjects']);
        $name = 'subject-report-'.($list['semester'] ?? 'empty').'.csv';

        return response()->streamDownload(fn () => print ($csv), $name, ['Content-Type' => 'text/csv']);
    }
}

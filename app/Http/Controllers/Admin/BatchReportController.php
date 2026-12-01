<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\ListBySemesterRequest;
use App\Http\Resources\BatchResource;
use App\Http\Resources\SubjectReportResource;
use App\Models\Batch;
use App\Models\Subject;
use App\Services\ReportExportService;
use App\Services\ReportService;
use App\Services\SubjectService;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class BatchReportController extends Controller
{
    public function __construct(private readonly SubjectService $subjectService) {}

    public function show(ListBySemesterRequest $request, Batch $batch, ReportService $reportService): Response
    {
        Gate::authorize('viewReport', Subject::class);

        $list = $this->subjectService->listForReport($request->validated('semester'), $batch);

        return Inertia::render('admin/reports/batch', [
            'batch' => BatchResource::make($batch->load('creator')),
            'semesters' => $list['semesters'],
            'semester' => $list['semester'],
            'totals' => $reportService->totals($list['subjects']),
            'subjects' => SubjectReportResource::collection($list['subjects']),
        ]);
    }

    public function export(
        ListBySemesterRequest $request,
        Batch $batch,
        ReportExportService $exportService,
    ): StreamedResponse {
        Gate::authorize('viewReport', Subject::class);

        $list = $this->subjectService->listForReport($request->validated('semester'), $batch);
        $csv = $exportService->toCsv($list['subjects']);
        $name = 'subject-report-'.Str::slug($batch->name).'-'.($list['semester'] ?? 'empty').'.csv';

        return response()->streamDownload(fn () => print ($csv), $name, ['Content-Type' => 'text/csv']);
    }
}

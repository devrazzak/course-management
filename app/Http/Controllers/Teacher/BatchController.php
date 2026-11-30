<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBatchRequest;
use App\Http\Resources\BatchResource;
use App\Http\Resources\StudentResource;
use App\Http\Resources\SubjectResource;
use App\Models\Batch;
use App\Services\BatchService;
use App\Services\SubjectService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class BatchController extends Controller
{
    public function __construct(private readonly BatchService $batchService) {}

    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Batch::class);

        return Inertia::render('teacher/batches/index', [
            'batches' => BatchResource::collection($this->batchService->paginateForTeacher($request->user())),
        ]);
    }

    public function store(StoreBatchRequest $request): RedirectResponse
    {
        Gate::authorize('create', Batch::class);

        $batch = $this->batchService->create($request->user(), $request->validated('name'));

        return redirect()->route('teacher.batches.show', $batch)->with('success', 'Batch created.');
    }

    public function show(Request $request, Batch $batch, SubjectService $subjectService): Response
    {
        Gate::authorize('view', $batch);

        return Inertia::render('teacher/batches/show', [
            'batch' => BatchResource::make($batch->load('creator')),
            'subjects' => SubjectResource::collection(
                $subjectService->activeOfTeacherInBatch($request->user(), $batch),
            ),
            'students' => StudentResource::collection($this->batchService->paginateStudents($batch)),
            'canDelete' => $request->user()->can('delete', $batch),
        ]);
    }

    public function destroy(Batch $batch): RedirectResponse
    {
        Gate::authorize('delete', $batch);

        $this->batchService->delete($batch);

        return redirect()->route('teacher.batches.index')->with('success', 'Batch deleted.');
    }
}

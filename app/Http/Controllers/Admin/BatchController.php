<?php

namespace App\Http\Controllers\Admin;

use App\Enums\Term;
use App\Http\Controllers\Controller;
use App\Http\Requests\ListBySemesterRequest;
use App\Http\Requests\StoreBatchRequest;
use App\Http\Resources\BatchResource;
use App\Http\Resources\StudentResource;
use App\Http\Resources\SubjectResource;
use App\Models\Batch;
use App\Services\BatchService;
use App\Services\DeletionService;
use App\Services\SubjectService;
use App\Services\UserService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class BatchController extends Controller
{
    public function __construct(private readonly BatchService $batchService) {}

    public function index(): Response
    {
        Gate::authorize('viewAny', Batch::class);

        return Inertia::render('admin/batches/index', [
            'batches' => BatchResource::collection($this->batchService->paginateAll()),
        ]);
    }

    public function store(StoreBatchRequest $request): RedirectResponse
    {
        Gate::authorize('create', Batch::class);

        $batch = $this->batchService->create($request->user(), $request->batchName());

        return redirect()->route('admin.batches.show', $batch)->with('success', 'Batch created.');
    }

    public function show(
        ListBySemesterRequest $request,
        Batch $batch,
        SubjectService $subjectService,
        UserService $userService,
        DeletionService $deletionService,
    ): Response {
        Gate::authorize('view', $batch);

        $list = $subjectService->listForBatch($batch, $request->validated('semester'));

        return Inertia::render('admin/batches/show', [
            'batch' => BatchResource::make(
                $batch->load('creator')->loadCount(['subjects' => fn (Builder $query) => $query->active()]),
            ),
            'semesters' => $list['semesters'],
            'semester' => $list['semester'],
            'subjects' => SubjectResource::collection($list['subjects']),
            'teachers' => $userService->teacherOptions(),
            'terms' => Term::options(),
            'students' => StudentResource::collection($this->batchService->paginateStudents($batch)),
            'canDelete' => $request->user()->can('delete', $batch),
            'contents' => $deletionService->batchContents($batch),
        ]);
    }

    public function archivedSubjects(Batch $batch, SubjectService $subjectService): Response
    {
        Gate::authorize('view', $batch);

        return Inertia::render('admin/batches/archived-subjects', [
            'batch' => BatchResource::make($batch->load('creator')),
            'subjects' => SubjectResource::collection($subjectService->archivedOfBatch($batch)),
        ]);
    }

    public function destroy(Batch $batch): RedirectResponse
    {
        Gate::authorize('delete', $batch);

        $this->batchService->delete($batch);

        return redirect()->route('admin.batches.index')->with('success', 'Batch deleted.');
    }
}

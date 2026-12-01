<?php

namespace App\Http\Controllers\Teacher;

use App\Enums\Term;
use App\Http\Controllers\Controller;
use App\Http\Requests\ListBySemesterRequest;
use App\Http\Requests\StoreBatchRequest;
use App\Http\Resources\BatchResource;
use App\Http\Resources\StudentResource;
use App\Http\Resources\SubjectResource;
use App\Models\Batch;
use App\Services\BatchService;
use App\Services\SubjectService;
use Illuminate\Database\Eloquent\Builder;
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

        $batch = $this->batchService->create($request->user(), $request->batchName());

        return redirect()->route('teacher.batches.show', $batch)->with('success', 'Batch created.');
    }

    public function show(ListBySemesterRequest $request, Batch $batch, SubjectService $subjectService): Response
    {
        Gate::authorize('view', $batch);

        $teacher = $request->user();
        $list = $subjectService->listForBatch($batch, $request->validated('semester'), $teacher);

        return Inertia::render('teacher/batches/show', [
            'batch' => BatchResource::make($batch->load('creator')->loadCount([
                'subjects' => fn (Builder $query) => $query->whereBelongsTo($teacher, 'teacher')->active(),
            ])),
            'semesters' => $list['semesters'],
            'semester' => $list['semester'],
            'subjects' => SubjectResource::collection($list['subjects']),
            'terms' => Term::options(),
            'students' => StudentResource::collection($this->batchService->paginateStudents($batch)),
            'canDelete' => $teacher->can('delete', $batch),
        ]);
    }

    public function archivedSubjects(Request $request, Batch $batch, SubjectService $subjectService): Response
    {
        Gate::authorize('view', $batch);

        return Inertia::render('teacher/batches/archived-subjects', [
            'batch' => BatchResource::make($batch->load('creator')),
            'subjects' => SubjectResource::collection($subjectService->archivedOfBatch($batch, $request->user())),
        ]);
    }

    public function destroy(Batch $batch): RedirectResponse
    {
        Gate::authorize('delete', $batch);

        $this->batchService->delete($batch);

        return redirect()->route('teacher.batches.index')->with('success', 'Batch deleted.');
    }
}

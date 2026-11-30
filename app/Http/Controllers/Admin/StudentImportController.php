<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ImportStudentsRequest;
use App\Models\User;
use App\Rules\UploadRules;
use App\Services\BatchService;
use App\Services\StudentImportService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class StudentImportController extends Controller
{
    public function create(Request $request, BatchService $batchService): Response
    {
        Gate::authorize('create', User::class);

        return Inertia::render('admin/students/import', [
            'batches' => $batchService->options(),
            'limits' => UploadRules::limits('student_csv'),
            'result' => $request->session()->get('import_result'),
        ]);
    }

    public function store(ImportStudentsRequest $request, StudentImportService $importService): RedirectResponse
    {
        Gate::authorize('create', User::class);

        $result = $importService->import($request->file('file')->getContent(), $request->integer('batch_id'));

        return redirect()->route('admin.students.import.create')->with('import_result', $result);
    }
}

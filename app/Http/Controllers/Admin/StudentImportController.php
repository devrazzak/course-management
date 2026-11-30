<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ImportStudentsRequest;
use App\Models\User;
use App\Services\StudentImportService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class StudentImportController extends Controller
{
    public function store(ImportStudentsRequest $request, StudentImportService $importService): RedirectResponse
    {
        Gate::authorize('create', User::class);

        $result = $importService->import($request->file('file')->getContent(), $request->integer('batch_id'));

        return redirect()->route('admin.users.index')->with('import_result', $result);
    }
}

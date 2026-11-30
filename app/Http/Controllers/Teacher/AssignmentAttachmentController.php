<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AssignmentAttachmentController extends Controller
{
    public function show(Assignment $assignment): StreamedResponse
    {
        Gate::authorize('manage', $assignment);
        abort_if($assignment->attachment_path === null, Response::HTTP_NOT_FOUND);

        return Storage::disk('local')->download($assignment->attachment_path, $assignment->attachment_name);
    }
}

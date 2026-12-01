<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Http\Requests\Teacher\StoreLectureRequest;
use App\Http\Requests\Teacher\UpdateLectureRequest;
use App\Models\Lecture;
use App\Models\Subject;
use App\Services\LectureService;
use App\Support\PdfFile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class LectureController extends Controller
{
    public function __construct(private readonly LectureService $lectureService) {}

    /**
     * The form is a dialog on the subject page; this keeps old links working.
     */
    public function create(Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        return redirect()->route('teacher.subjects.show', $subject);
    }

    public function store(StoreLectureRequest $request, Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        $this->lectureService->create($subject, $request->safe()->except('file'), $request->file('file'));

        return redirect()->route('teacher.subjects.show', $subject)->with('success', 'Lecture uploaded.');
    }

    /**
     * The form is a dialog on the subject page; this keeps old links working.
     */
    public function edit(Lecture $lecture): RedirectResponse
    {
        Gate::authorize('manage', $lecture);

        return redirect()->route('teacher.subjects.show', $lecture->subject_id);
    }

    public function update(UpdateLectureRequest $request, Lecture $lecture): RedirectResponse
    {
        Gate::authorize('manage', $lecture);

        $this->lectureService->update($lecture, $request->safe()->except('file'), $request->file('file'));

        return redirect()->route('teacher.subjects.show', $lecture->subject_id)->with('success', 'Lecture saved.');
    }

    public function destroy(Lecture $lecture): RedirectResponse
    {
        Gate::authorize('manage', $lecture);

        $this->lectureService->delete($lecture);

        return redirect()->route('teacher.subjects.show', $lecture->subject_id)->with('success', 'Lecture deleted.');
    }

    public function download(Lecture $lecture): StreamedResponse
    {
        Gate::authorize('manage', $lecture);

        return Storage::disk('local')->download($lecture->file_path, $lecture->download_name);
    }

    public function view(Lecture $lecture): StreamedResponse
    {
        Gate::authorize('manage', $lecture);

        return PdfFile::inline($lecture->file_path, $lecture->download_name);
    }
}

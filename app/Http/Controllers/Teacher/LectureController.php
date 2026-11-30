<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Http\Requests\Teacher\StoreLectureRequest;
use App\Http\Requests\Teacher\UpdateLectureRequest;
use App\Http\Resources\LectureResource;
use App\Http\Resources\SubjectResource;
use App\Models\Lecture;
use App\Models\Subject;
use App\Rules\UploadRules;
use App\Services\LectureService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class LectureController extends Controller
{
    public function __construct(private readonly LectureService $lectureService) {}

    public function create(Subject $subject): Response
    {
        Gate::authorize('manage', $subject);

        return Inertia::render('teacher/lectures/create', [
            'subject' => SubjectResource::make($subject->load(['batch', 'teacher'])),
            'nextNumber' => $this->lectureService->nextNumber($subject),
            'limits' => UploadRules::limits('lecture'),
        ]);
    }

    public function store(StoreLectureRequest $request, Subject $subject): RedirectResponse
    {
        Gate::authorize('manage', $subject);

        $this->lectureService->create($subject, $request->safe()->except('file'), $request->file('file'));

        return redirect()->route('teacher.subjects.show', $subject)->with('success', 'Lecture uploaded.');
    }

    public function edit(Lecture $lecture): Response
    {
        Gate::authorize('manage', $lecture);

        return Inertia::render('teacher/lectures/edit', [
            'subject' => SubjectResource::make($lecture->subject->load(['batch', 'teacher'])),
            'lecture' => LectureResource::make($lecture),
            'limits' => UploadRules::limits('lecture'),
        ]);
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
}

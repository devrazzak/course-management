<?php

namespace App\Services;

use App\Models\Lecture;
use App\Models\Subject;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;

class LectureService
{
    public function __construct(private readonly FileService $fileService) {}

    /**
     * @return Collection<int, Lecture>
     */
    public function listForSubject(Subject $subject): Collection
    {
        return $subject->lectures()->latest('id')->get();
    }

    public function nextNumber(Subject $subject): int
    {
        return (int) $subject->lectures()->max('lecture_no') + 1;
    }

    /**
     * @param  array{exam: string, lecture_no: int, title: string, description: ?string}  $data
     */
    public function create(Subject $subject, array $data, UploadedFile $file): Lecture
    {
        return $subject->lectures()->create([
            ...$data,
            'file_path' => $this->fileService->store($file, "lectures/{$subject->id}"),
        ]);
    }

    /**
     * @param  array{exam: string, lecture_no: int, title: string, description: ?string}  $data
     */
    public function update(Lecture $lecture, array $data, ?UploadedFile $file): void
    {
        $oldPath = $lecture->file_path;

        if ($file) {
            $data['file_path'] = $this->fileService->store($file, "lectures/{$lecture->subject_id}");
        }

        $lecture->update($data);

        if ($file) {
            $this->fileService->delete($oldPath);
        }
    }

    public function delete(Lecture $lecture): void
    {
        $lecture->delete();

        $this->fileService->delete($lecture->file_path);
    }
}

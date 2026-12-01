<?php

namespace App\Services;

use App\Models\Batch;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

class BatchService
{
    public function __construct(private readonly DeletionService $deletionService) {}

    /**
     * Every batch as select options.
     *
     * @return array<int, array{value: string, label: string}>
     */
    public function options(): array
    {
        return Batch::query()
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (Batch $batch): array => ['value' => (string) $batch->id, 'label' => $batch->name])
            ->all();
    }

    /**
     * @return LengthAwarePaginator<int, Batch>
     */
    public function paginateAll(): LengthAwarePaginator
    {
        return $this->paginate(Batch::query()->withCount('subjects'));
    }

    /**
     * The subject count is the same as on the batch page: own and active.
     *
     * @return LengthAwarePaginator<int, Batch>
     */
    public function paginateForTeacher(User $teacher): LengthAwarePaginator
    {
        return $this->paginate(Batch::query()->visibleToTeacher($teacher)->withCount([
            'subjects' => fn (Builder $query) => $query->whereBelongsTo($teacher, 'teacher')->active(),
        ]));
    }

    /**
     * @return LengthAwarePaginator<int, User>
     */
    public function paginateStudents(Batch $batch): LengthAwarePaginator
    {
        return $batch->students()
            ->orderBy('university_id')
            ->paginate(config('course.pagination.per_page'))
            ->withQueryString();
    }

    public function create(User $creator, string $name): Batch
    {
        return Batch::query()->create(['name' => $name, 'created_by' => $creator->id]);
    }

    public function delete(Batch $batch): void
    {
        $this->deletionService->batch($batch);
    }

    /**
     * @param  Builder<Batch>  $query
     * @return LengthAwarePaginator<int, Batch>
     */
    private function paginate(Builder $query): LengthAwarePaginator
    {
        return $query->with('creator')
            ->withCount('students')
            ->orderByDesc('id')
            ->paginate(config('course.pagination.per_page'))
            ->withQueryString();
    }
}

<?php

namespace App\Services;

use App\Models\Subject;
use Illuminate\Database\Eloquent\Collection;

class ReportService
{
    /**
     * @param  Collection<int, Subject>  $subjects  from SubjectService::listForReport()
     * @return array<string, int>
     */
    public function totals(Collection $subjects): array
    {
        return [
            'subjects' => $subjects->count(),
            'lectures' => (int) $subjects->sum('lectures_count'),
            'assignments' => (int) $subjects->sum('assignments_count'),
            'submissions' => (int) $subjects->sum('submissions_count'),
            'graded' => (int) $subjects->sum('graded_count'),
            'expected' => (int) $subjects->sum('expected_submissions_count'),
        ];
    }

    /**
     * One summary per batch that has subjects in the list, the newest batch first.
     *
     * @param  Collection<int, Subject>  $subjects
     * @return array<int, array{id: int, name: string, students: int, totals: array<string, int>}>
     */
    public function byBatch(Collection $subjects): array
    {
        return $subjects->groupBy('batch_id')
            ->sortKeysDesc()
            ->map(fn (Collection $group): array => [
                'id' => $group->first()->batch->id,
                'name' => $group->first()->batch->name,
                'students' => $group->first()->batch->active_students_count,
                'totals' => $this->totals($group),
            ])
            ->values()
            ->all();
    }
}

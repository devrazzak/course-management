<?php

namespace App\Services;

use App\Models\Subject;
use Illuminate\Database\Eloquent\Collection;

class ReportExportService
{
    /**
     * @param  Collection<int, Subject>  $subjects
     */
    public function toCsv(Collection $subjects): string
    {
        $file = fopen('php://temp', 'r+');
        $this->writeRow($file, [
            'Code', 'Title', 'Batch', 'Teacher', 'Semester', 'Lectures', 'Assignments', 'Expected submissions', 'Submissions', 'Graded',
        ]);

        foreach ($subjects as $subject) {
            $this->writeRow($file, [
                $subject->code,
                $subject->title,
                $subject->batch->name,
                $subject->teacher->name,
                $subject->semester->label(),
                $subject->lectures_count,
                $subject->assignments_count,
                $subject->expected_submissions_count,
                $subject->submissions_count,
                $subject->graded_count,
            ]);
        }

        rewind($file);

        // The byte order mark makes Excel read the file as UTF-8
        return "\xEF\xBB\xBF".stream_get_contents($file);
    }

    /**
     * @param  resource  $file
     * @param  array<int, string|int>  $values
     */
    private function writeRow($file, array $values): void
    {
        // A spreadsheet would run a cell that starts like a formula
        $safe = array_map(
            fn (string|int $value): string => preg_replace('/^[=+\-@\t\r]/', "'$0", (string) $value),
            $values,
        );

        fputcsv($file, $safe, escape: '');
    }
}

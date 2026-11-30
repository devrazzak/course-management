<?php

namespace App\Services;

use App\Enums\UserRole;
use App\Rules\AccountRules;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;

class StudentImportService
{
    private const HEADERS = [
        ['name', 'university_id'],
        ['name', 'university_id', 'email'],
    ];

    public function __construct(private readonly UserService $userService) {}

    /**
     * Create the valid rows of a CSV file and report the others.
     *
     * @return array{added: int, skipped: array<int, array{line: int, name: string, university_id: string, reasons: array<int, string>}>}
     *
     * @throws ValidationException
     */
    public function import(string $csv, int $batchId): array
    {
        // Hashing one password per row can take longer than the default limit
        set_time_limit(0);

        $rows = $this->parse($csv);
        $added = 0;
        $skipped = [];

        foreach ($rows as $line => $row) {
            $validator = Validator::make($row, AccountRules::identity(UserRole::Student));

            if ($validator->fails()) {
                $skipped[] = [
                    'line' => $line,
                    'name' => $row['name'],
                    'university_id' => $row['university_id'],
                    'reasons' => $validator->errors()->all(),
                ];

                continue;
            }

            $this->userService->createStudent([...$row, 'batch_id' => $batchId]);
            $added++;
        }

        return ['added' => $added, 'skipped' => $skipped];
    }

    /**
     * @return array<int, array{name: string, university_id: string, email: ?string}> keyed by line number
     */
    private function parse(string $csv): array
    {
        if (! mb_check_encoding($csv, 'UTF-8')) {
            throw ValidationException::withMessages(['file' => 'Save the file as "CSV UTF-8" and try again.']);
        }

        // Excel starts UTF-8 files with a byte order mark
        $lines = preg_split('/\R/', preg_replace('/^\xEF\xBB\xBF/', '', $csv));
        $header = array_map(strtolower(...), $this->fields(array_shift($lines)));

        if (! in_array($header, self::HEADERS, true)) {
            throw ValidationException::withMessages([
                'file' => 'The first line must be name,university_id or name,university_id,email.',
            ]);
        }

        $rows = [];

        foreach ($lines as $index => $line) {
            $fields = $this->fields($line);

            if (implode('', $fields) !== '') {
                // Line 1 is the header; missing columns become empty and extra ones are ignored
                $row = array_combine($header, array_slice(array_pad($fields, count($header), ''), 0, count($header)));

                // The unique index allows many nulls but only one empty string
                $rows[$index + 2] = [...$row, 'email' => ($row['email'] ?? '') ?: null];
            }
        }

        return $rows;
    }

    /**
     * @return array<int, string>
     */
    private function fields(string $line): array
    {
        return array_map(fn (?string $field): string => trim($field ?? ''), str_getcsv($line, escape: ''));
    }
}

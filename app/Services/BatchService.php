<?php

namespace App\Services;

use App\Models\Batch;

class BatchService
{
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
}

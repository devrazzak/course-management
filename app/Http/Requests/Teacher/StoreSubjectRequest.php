<?php

namespace App\Http\Requests\Teacher;

use App\Models\Batch;
use Illuminate\Validation\Rule;

class StoreSubjectRequest extends SubjectRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'batch_id' => ['required', Rule::exists(Batch::class, 'id')],
            ...$this->subjectRules($this->integer('batch_id')),
        ];
    }
}

<?php

namespace App\Http\Requests\Teacher;

use App\Enums\Term;
use App\Models\Subject;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

abstract class SubjectRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    protected function subjectRules(int $batchId, ?Subject $subject = null): array
    {
        $isUnique = Rule::unique(Subject::class)
            ->where('batch_id', $batchId)
            ->where('term', $this->input('term'))
            ->where('year', $this->input('year'))
            ->ignore($subject);

        return [
            'code' => ['required', 'string', 'max:20', $isUnique],
            'title' => ['required', 'string', 'max:100'],
            'term' => ['required', Rule::enum(Term::class)],
            'year' => ['required', 'integer', 'between:2000,'.(now()->year + 1)],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ['code.unique' => 'This batch already has a subject with this code in the same semester.'];
    }
}

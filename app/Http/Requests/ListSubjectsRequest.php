<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/** Used by both the teacher and the student area. */
class ListSubjectsRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'semester' => ['nullable', 'string'],
        ];
    }
}

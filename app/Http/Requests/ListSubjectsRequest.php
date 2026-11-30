<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/** Every page that lists subjects by semester. */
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

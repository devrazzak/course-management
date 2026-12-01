<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/** Every page that lists subjects or assignments by semester. */
class ListBySemesterRequest extends FormRequest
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

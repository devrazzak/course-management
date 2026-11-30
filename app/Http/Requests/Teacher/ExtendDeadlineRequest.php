<?php

namespace App\Http\Requests\Teacher;

use Illuminate\Foundation\Http\FormRequest;

class ExtendDeadlineRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        $current = $this->route('assignment')->due_at->format('Y-m-d\TH:i');

        return [
            'due_at' => ['required', 'date_format:Y-m-d\TH:i', "after:{$current}"],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return ['due_at.after' => 'The new deadline must be later than the current one.'];
    }
}

<?php

namespace App\Http\Requests;

use App\Models\Batch;
use Closure;
use Illuminate\Foundation\Http\FormRequest;

/** Used by both the admin and the teacher area. */
class StoreBatchRequest extends FormRequest
{
    /**
     * Only the number is entered, so a batch cannot be created twice under two spellings.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'number' => ['bail', 'required', 'regex:/^[1-9]\d{0,3}$/D', function (string $attribute, mixed $value, Closure $fail): void {
                if (Batch::query()->where('name', $this->batchName())->exists()) {
                    $fail("{$this->batchName()} already exists.");
                }
            }],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'number.required' => 'The batch number is required.',
            'number.regex' => 'Write a number from 1 to 9999, such as 67.',
        ];
    }

    public function batchName(): string
    {
        return "Batch-{$this->input('number')}";
    }
}

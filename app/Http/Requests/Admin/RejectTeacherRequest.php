<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class RejectTeacherRequest extends FormRequest
{
    /** Before validation, so its messages never tell anything about the account. */
    public function authorize(): bool
    {
        return $this->user()->can('review', $this->route('user'));
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'reject_reason' => ['required', 'string', 'max:255'],
        ];
    }
}

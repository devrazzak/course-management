<?php

namespace App\Http\Requests\Admin;

use App\Enums\UserRole;
use App\Models\Batch;
use App\Models\User;
use App\Rules\AccountRules;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateUserRequest extends FormRequest
{
    /** Before validation, so its messages never tell anything about an admin account. */
    public function authorize(): bool
    {
        return $this->user()->can('update', $this->route('user'));
    }

    /**
     * The fields follow the role of the account: designation for a teacher, batch for a student.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        /** @var User $user */
        $user = $this->route('user');

        return [
            ...AccountRules::identity($user->role, $user),
            ...match ($user->role) {
                UserRole::Teacher => ['designation' => ['required', 'string', 'max:50']],
                UserRole::Student => ['batch_id' => ['required', Rule::exists(Batch::class, 'id')]],
                default => [],
            },
        ];
    }
}

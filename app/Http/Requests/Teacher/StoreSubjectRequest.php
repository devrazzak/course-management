<?php

namespace App\Http\Requests\Teacher;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\Batch;
use App\Models\User;
use Illuminate\Validation\Rule;

class StoreSubjectRequest extends SubjectRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        $isActiveTeacher = Rule::exists(User::class, 'id')
            ->where('role', UserRole::Teacher->value)
            ->where('status', UserStatus::Active->value);

        return [
            'batch_id' => ['required', Rule::exists(Batch::class, 'id')],
            // Only the admin chooses the teacher; a teacher always creates an own subject
            ...($this->user()->hasRole(UserRole::Admin) ? ['teacher_id' => ['required', $isActiveTeacher]] : []),
            ...$this->subjectRules($this->integer('batch_id')),
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return ['teacher_id' => 'teacher'];
    }

    public function teacher(): User
    {
        return $this->user()->hasRole(UserRole::Admin)
            ? User::query()->findOrFail($this->integer('teacher_id'))
            : $this->user();
    }
}

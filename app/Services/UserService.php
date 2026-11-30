<?php

namespace App\Services;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

class UserService
{
    /**
     * @param  array{search?: ?string, role?: ?string, status?: ?string}  $filters
     * @return LengthAwarePaginator<int, User>
     */
    public function paginate(array $filters): LengthAwarePaginator
    {
        return User::query()
            ->with('batch')
            ->withHistory()
            ->when($filters['search'] ?? null, fn (Builder $query, string $search) => $query->search($search))
            ->when($filters['role'] ?? null, fn (Builder $query, string $role) => $query->where('role', $role))
            ->when($filters['status'] ?? null, fn (Builder $query, string $status) => $query->where('status', $status))
            ->latest('id')
            ->paginate(config('course.pagination.per_page'))
            ->withQueryString();
    }

    /**
     * @param  array{name: string, email: string, university_id: string, designation: string}  $data
     */
    public function createTeacher(array $data): User
    {
        return $this->createWithDefaultPassword([...$data, 'role' => UserRole::Teacher]);
    }

    /**
     * @param  array{name: string, email?: ?string, university_id: string, batch_id: int}  $data
     */
    public function createStudent(array $data): User
    {
        return $this->createWithDefaultPassword([...$data, 'role' => UserRole::Student]);
    }

    public function setStatus(User $user, UserStatus $status): void
    {
        $user->update(['status' => $status]);
    }

    public function reject(User $teacher, string $reason): void
    {
        $teacher->update(['status' => UserStatus::Rejected, 'reject_reason' => $reason]);
    }

    public function resetPassword(User $user): void
    {
        $user->update(['password' => $user->university_id, 'must_change_password' => true]);
    }

    public function delete(User $user): void
    {
        $user->delete();
    }

    public function changeBatch(User $student, int $batchId): void
    {
        $student->update(['batch_id' => $batchId]);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function createWithDefaultPassword(array $data): User
    {
        return User::query()->create([
            ...$data,
            'password' => $data['university_id'],
            'status' => UserStatus::Active,
            'must_change_password' => true,
        ]);
    }
}

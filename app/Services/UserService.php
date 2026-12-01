<?php

namespace App\Services;

use App\Enums\UserRole;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

class UserService
{
    public function __construct(private readonly DeletionService $deletionService) {}

    /**
     * Active teachers as select options.
     *
     * @return array<int, array{value: string, label: string}>
     */
    public function teacherOptions(): array
    {
        return User::query()
            ->where('role', UserRole::Teacher)
            ->where('status', UserStatus::Active)
            ->orderBy('name')
            ->get(['id', 'name', 'university_id'])
            ->map(fn (User $teacher): array => [
                'value' => (string) $teacher->id,
                'label' => "{$teacher->name} ({$teacher->university_id})",
            ])
            ->all();
    }

    /**
     * Other users come first, newest first; students follow in university ID order.
     *
     * @param  array{search?: ?string, role?: ?string, status?: ?string}  $filters
     * @return LengthAwarePaginator<int, User>
     */
    public function paginate(array $filters): LengthAwarePaginator
    {
        return User::query()
            ->with('batch')
            // Shown in the delete confirmation
            ->withCount(['subjects', 'submissions', 'createdBatches'])
            ->when($filters['search'] ?? null, fn (Builder $query, string $search) => $query->search($search))
            ->when($filters['role'] ?? null, fn (Builder $query, string $role) => $query->where('role', $role))
            ->when($filters['status'] ?? null, fn (Builder $query, string $status) => $query->where('status', $status))
            ->orderByRaw('case when role = ? then 1 else 0 end', [UserRole::Student->value])
            ->orderByRaw('case when role = ? then university_id end', [UserRole::Student->value])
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

    /**
     * @param  array{name: string, email: ?string, university_id: string, designation?: string, batch_id?: int}  $data
     */
    public function update(User $user, array $data): void
    {
        $user->fill($data);

        // The default password is the university ID, so it follows a corrected ID until the user picks their own
        if ($user->must_change_password && $user->isDirty('university_id')) {
            $user->password = $user->university_id;
        }

        $user->save();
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

    public function delete(User $user, User $admin): void
    {
        $this->deletionService->user($user, $admin);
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

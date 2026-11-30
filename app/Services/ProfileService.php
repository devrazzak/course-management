<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Http\UploadedFile;

class ProfileService
{
    public function __construct(private readonly FileService $fileService) {}

    /**
     * @param  array{name: string, email?: ?string, phone?: ?string}  $data
     */
    public function update(User $user, array $data): void
    {
        $user->update($data);
    }

    public function updatePhoto(User $user, UploadedFile $photo): void
    {
        $oldPath = $user->avatar_path;

        $user->update(['avatar_path' => $this->fileService->store($photo, "avatars/{$user->id}")]);

        $this->fileService->delete($oldPath);
    }
}

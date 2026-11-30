<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

/** Stores uploads on the private disk. */
class FileService
{
    private const DISK = 'local';

    public function store(UploadedFile $file, string $directory): string
    {
        // Keeps the validated extension; store() would guess it, and guesses zip for many Office files
        $name = Str::uuid().'.'.Str::lower($file->getClientOriginalExtension());
        $path = $file->storeAs($directory, $name, self::DISK);

        return $path ?: throw new RuntimeException("The upload could not be stored in {$directory}.");
    }

    public function delete(?string $path): void
    {
        if ($path !== null) {
            Storage::disk(self::DISK)->delete($path);
        }
    }
}

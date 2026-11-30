<?php

namespace App\Support;

use Illuminate\Support\Str;

/** Builds a readable file name, because uploads are stored under random names. */
class DownloadName
{
    public static function make(string $label, string $path): string
    {
        return Str::limit(Str::slug($label), 100, '').'.'.pathinfo($path, PATHINFO_EXTENSION);
    }
}

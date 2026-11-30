<?php

namespace App\Rules;

/** Reads the upload limits of `config/course.php`. */
class UploadRules
{
    /**
     * @return array<int, string>
     */
    public static function for(string $type): array
    {
        return [
            'file',
            'extensions:'.implode(',', config("course.uploads.{$type}.extensions")),
            'max:'.config("course.uploads.{$type}.max_kb"),
        ];
    }

    /**
     * The same limits for the file field in React.
     *
     * @return array{extensions: array<int, string>, max_mb: int}
     */
    public static function limits(string $type): array
    {
        return [
            'extensions' => config("course.uploads.{$type}.extensions"),
            'max_mb' => intdiv(config("course.uploads.{$type}.max_kb"), 1024),
        ];
    }
}

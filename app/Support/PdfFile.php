<?php

namespace App\Support;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/** Shows a stored PDF in the browser. Browsers cannot show other upload types, so those are only downloaded. */
class PdfFile
{
    public static function is(?string $path): bool
    {
        return $path !== null && Str::lower(pathinfo($path, PATHINFO_EXTENSION)) === 'pdf';
    }

    public static function inline(?string $path, string $name): StreamedResponse
    {
        abort_unless(self::is($path), Response::HTTP_NOT_FOUND);

        // Uploads are checked by extension only, so the server sets the type itself:
        // a renamed web page is then never run by the browser.
        return Storage::disk('local')->response($path, $name, [
            'Content-Type' => 'application/pdf',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}

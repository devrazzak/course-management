<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\Storage;

/** Writes a one-page PDF to the private disk, so the demo downloads work. */
class DemoFile
{
    public static function create(string $path, string $text): string
    {
        Storage::disk('local')->put($path, self::pdf($text));

        return $path;
    }

    private static function pdf(string $text): string
    {
        $content = 'BT /F1 20 Tf 72 760 Td ('.addcslashes($text, '()\\').') Tj ET';
        $objects = [
            '<< /Type /Catalog /Pages 2 0 R >>',
            '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
            '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R'
                .' /Resources << /Font << /F1 5 0 R >> >> >>',
            '<< /Length '.strlen($content)." >>\nstream\n{$content}\nendstream",
            '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
        ];

        $pdf = "%PDF-1.4\n";
        $offsets = '';

        foreach ($objects as $index => $object) {
            $offsets .= sprintf("%010d 00000 n \n", strlen($pdf));
            $pdf .= ($index + 1)." 0 obj\n{$object}\nendobj\n";
        }

        $start = strlen($pdf);
        $size = count($objects) + 1;

        return "{$pdf}xref\n0 {$size}\n0000000000 65535 f \n{$offsets}"
            ."trailer\n<< /Size {$size} /Root 1 0 R >>\nstartxref\n{$start}\n%%EOF\n";
    }
}

<?php

namespace App\Enums;

use App\Enums\Concerns\HasOptions;

/** The exam a lecture or assignment belongs to. */
enum Exam: string
{
    use HasOptions;

    // Lists show the exams in this order
    case Final = 'final';
    case Midterm = 'midterm';

    public function label(): string
    {
        return match ($this) {
            self::Final => 'Final',
            self::Midterm => 'Mid Term',
        };
    }
}

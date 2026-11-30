<?php

namespace App\Enums;

use App\Enums\Concerns\HasOptions;

enum SubmissionStatus: string
{
    use HasOptions;

    case Pending = 'pending';
    case Submitted = 'submitted';
    case Late = 'late';
    case Graded = 'graded';
}

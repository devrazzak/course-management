<?php

namespace App\Enums;

use App\Enums\Concerns\HasOptions;

enum Term: string
{
    use HasOptions;

    case Spring = 'spring';
    case Summer = 'summer';
    case Fall = 'fall';

    public function label(): string
    {
        return $this->name;
    }
}

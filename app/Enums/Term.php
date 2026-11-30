<?php

namespace App\Enums;

enum Term: string
{
    case Spring = 'spring';
    case Summer = 'summer';
    case Fall = 'fall';

    public function label(): string
    {
        return $this->name;
    }
}

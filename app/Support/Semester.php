<?php

namespace App\Support;

use App\Enums\Term;

/** A term and year, e.g. "Fall 2026" with the URL key "fall-2026". */
final readonly class Semester
{
    public function __construct(public Term $term, public int $year) {}

    public function key(): string
    {
        return "{$this->term->value}-{$this->year}";
    }

    public function label(): string
    {
        return "{$this->term->label()} {$this->year}";
    }

    /**
     * @return array{value: string, label: string}
     */
    public function toOption(): array
    {
        return ['value' => $this->key(), 'label' => $this->label()];
    }
}

<?php

namespace App\Enums\Concerns;

trait HasOptions
{
    public function label(): string
    {
        return $this->name;
    }

    /**
     * Select options for React.
     *
     * @return array<int, array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(
            fn (self $case): array => ['value' => $case->value, 'label' => $case->label()],
            self::cases(),
        );
    }
}

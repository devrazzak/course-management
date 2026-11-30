import { OptionSelect } from '@rax-ds/ui';

import type { Option } from '@/types/models';

// A select item cannot have an empty value
const ALL = 'all';

type FilterSelectProps = {
    label: string;
    allLabel: string;
    options: Option[];
    value: string | undefined;
    onChange: (value: string | undefined) => void;
};

export function FilterSelect({ label, allLabel, options, value, onChange }: FilterSelectProps) {
    return (
        <OptionSelect
            size="sm"
            className="w-44 bg-card"
            aria-label={label}
            options={[{ value: ALL, label: allLabel }, ...options]}
            value={value ?? ALL}
            onValueChange={selected => onChange(selected === ALL ? undefined : selected)}
        />
    );
}

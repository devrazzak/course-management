import { Field, FieldError, FieldLabel, ToggleGroup, ToggleGroupItem } from '@rax-ds/ui';

import { RequiredMark } from '@/components/form/required-mark';
import type { Option } from '@/types/models';

type ChoiceFieldProps = {
    id: string;
    label: string;
    required?: boolean;
    options: Option[];
    value: string;
    onValueChange: (value: string) => void;
    error?: string;
};

/** A choice between a few options, all visible as buttons. */
export function ChoiceField(props: ChoiceFieldProps) {
    const { id, label, required, options, value, onValueChange, error } = props;

    return (
        <Field data-invalid={!!error}>
            <FieldLabel id={`${id}-label`}>
                {label}
                {required && <RequiredMark />}
            </FieldLabel>
            <ToggleGroup
                id={id}
                type="single"
                size="sm"
                className="w-full rounded-md bg-muted p-1"
                aria-labelledby={`${id}-label`}
                aria-describedby={`${id}-error`}
                value={value}
                // Clicking the chosen option again sends an empty value
                onValueChange={next => next && onValueChange(next)}
            >
                {options.map(option => (
                    <ToggleGroupItem
                        key={option.value}
                        value={option.value}
                        className="h-8 flex-1 hover:bg-card data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                    >
                        {option.label}
                    </ToggleGroupItem>
                ))}
            </ToggleGroup>
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

import { Field, FieldDescription, FieldError, FieldLabel, OptionSelect } from '@rax-ds/ui';

import type { Option } from '@/types/models';

type SelectFieldProps = {
    id: string;
    label: string;
    options: Option[];
    value: string;
    onValueChange: (value: string) => void;
    placeholder?: string;
    error?: string;
    hint?: string;
};

export function SelectField({ id, label, error, hint, ...props }: SelectFieldProps) {
    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <OptionSelect
                id={id}
                size="sm"
                className="w-full"
                aria-invalid={!!error}
                aria-describedby={`${id}-hint ${id}-error`}
                {...props}
            />
            {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

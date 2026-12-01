import { Field, FieldDescription, FieldError, FieldLabel, OptionSelect } from '@rax-ds/ui';

import { RequiredMark } from '@/components/form/required-mark';
import type { Option } from '@/types/models';

type SelectFieldProps = {
    id: string;
    label: string;
    required?: boolean;
    options: Option[];
    value: string;
    onValueChange: (value: string) => void;
    placeholder: string;
    error?: string;
    hint?: string;
};

export function SelectField({ id, label, required, error, hint, ...props }: SelectFieldProps) {
    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>
                {label}
                {required && <RequiredMark />}
            </FieldLabel>
            <OptionSelect
                id={id}
                size="sm"
                className="w-full"
                aria-required={required}
                aria-invalid={!!error}
                aria-describedby={`${id}-hint ${id}-error`}
                {...props}
            />
            {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

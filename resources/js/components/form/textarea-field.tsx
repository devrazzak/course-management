import { Field, FieldDescription, FieldError, FieldLabel, Textarea } from '@rax-ds/ui';

import { RequiredMark } from '@/components/form/required-mark';

type TextareaFieldProps = {
    id: string;
    label: string;
    required?: boolean;
    value: string;
    placeholder: string;
    onValueChange: (value: string) => void;
    error?: string;
    hint?: string;
};

export function TextareaField(props: TextareaFieldProps) {
    const { id, label, required, value, placeholder, onValueChange, error, hint } = props;

    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>
                {label}
                {required && <RequiredMark />}
            </FieldLabel>
            <Textarea
                id={id}
                rows={4}
                value={value}
                placeholder={placeholder}
                aria-required={required}
                aria-invalid={!!error}
                aria-describedby={`${id}-hint ${id}-error`}
                onChange={event => onValueChange(event.target.value)}
            />
            {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

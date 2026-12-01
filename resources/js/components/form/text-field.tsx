import { Field, FieldDescription, FieldError, FieldLabel, Input, type InputProps } from '@rax-ds/ui';

import { RequiredMark } from '@/components/form/required-mark';

type TextFieldProps = Omit<InputProps, 'id' | 'onChange' | 'value'> & {
    id: string;
    label: string;
    value: string;
    onValueChange: (value: string) => void;
    error?: string;
    hint?: string;
};

/** `required` only marks the field; Laravel validates it, so the browser check stays off. */
export function TextField({ id, label, onValueChange, error, hint, required, ...props }: TextFieldProps) {
    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>
                {label}
                {required && <RequiredMark />}
            </FieldLabel>
            <Input
                id={id}
                size="sm"
                aria-required={required}
                aria-invalid={!!error}
                aria-describedby={`${id}-hint ${id}-error`}
                onChange={event => onValueChange(event.target.value)}
                {...props}
            />
            {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

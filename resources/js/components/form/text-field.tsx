import { Field, FieldDescription, FieldError, FieldLabel, Input, type InputProps } from '@rax-ds/ui';

type TextFieldProps = Omit<InputProps, 'id' | 'onChange' | 'value'> & {
    id: string;
    label: string;
    value: string;
    onValueChange: (value: string) => void;
    error?: string;
    hint?: string;
};

export function TextField({ id, label, onValueChange, error, hint, ...props }: TextFieldProps) {
    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Input
                id={id}
                size="sm"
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

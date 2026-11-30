import { Field, FieldDescription, FieldError, FieldLabel, Textarea } from '@rax-ds/ui';

type TextareaFieldProps = {
    id: string;
    label: string;
    value: string;
    onValueChange: (value: string) => void;
    error?: string;
    hint?: string;
};

export function TextareaField({ id, label, value, onValueChange, error, hint }: TextareaFieldProps) {
    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Textarea
                id={id}
                rows={4}
                value={value}
                aria-invalid={!!error}
                aria-describedby={`${id}-hint ${id}-error`}
                onChange={event => onValueChange(event.target.value)}
            />
            {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

import { Checkbox, Field, FieldContent, FieldDescription, FieldError, FieldLabel } from '@rax-ds/ui';

type CheckboxFieldProps = {
    id: string;
    label: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    error?: string;
    hint?: string;
};

export function CheckboxField({ id, label, checked, onCheckedChange, error, hint }: CheckboxFieldProps) {
    return (
        <Field orientation="horizontal" data-invalid={!!error}>
            <Checkbox
                id={id}
                checked={checked}
                aria-describedby={`${id}-hint ${id}-error`}
                onCheckedChange={value => onCheckedChange(value === true)}
            />
            <FieldContent>
                <FieldLabel htmlFor={id}>{label}</FieldLabel>
                {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
                <FieldError id={`${id}-error`}>{error}</FieldError>
            </FieldContent>
        </Field>
    );
}

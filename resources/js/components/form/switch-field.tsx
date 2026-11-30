import { Field, FieldContent, FieldDescription, FieldError, FieldLabel, Switch } from '@rax-ds/ui';

type SwitchFieldProps = {
    id: string;
    label: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    error?: string;
    hint?: string;
};

export function SwitchField({ id, label, checked, onCheckedChange, error, hint }: SwitchFieldProps) {
    return (
        <Field orientation="horizontal" data-invalid={!!error}>
            <Switch
                id={id}
                size="sm"
                checked={checked}
                aria-describedby={`${id}-hint ${id}-error`}
                onCheckedChange={onCheckedChange}
            />
            <FieldContent>
                <FieldLabel htmlFor={id}>{label}</FieldLabel>
                {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
                <FieldError id={`${id}-error`}>{error}</FieldError>
            </FieldContent>
        </Field>
    );
}

import { Field, FieldDescription, FieldError, FieldLabel, InputGroup, InputGroupInput } from '@rax-ds/ui';
import { useState } from 'react';

import { RequiredMark } from '@/components/form/required-mark';
import { EyeIcon, EyeOffIcon } from '@/components/icons';

type PasswordFieldProps = {
    id: string;
    label: string;
    required?: boolean;
    autoComplete: 'current-password' | 'new-password';
    value: string;
    placeholder: string;
    onValueChange: (value: string) => void;
    error?: string;
    hint?: string;
};

export function PasswordField(props: PasswordFieldProps) {
    const { id, label, required, autoComplete, value, placeholder, onValueChange, error, hint } = props;
    const [isShown, setIsShown] = useState(false);

    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>
                {label}
                {required && <RequiredMark />}
            </FieldLabel>
            <InputGroup size="sm">
                <InputGroupInput
                    id={id}
                    type={isShown ? 'text' : 'password'}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    aria-required={required}
                    aria-invalid={!!error}
                    aria-describedby={`${id}-hint ${id}-error`}
                    value={value}
                    onChange={event => onValueChange(event.target.value)}
                />
                <button
                    type="button"
                    aria-label={isShown ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
                    aria-controls={id}
                    className="-mr-2 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
                    onClick={() => setIsShown(!isShown)}
                >
                    {isShown ? <EyeOffIcon /> : <EyeIcon />}
                </button>
            </InputGroup>
            {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

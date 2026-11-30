import { Field, FieldDescription, FieldError, FieldLabel, Input, Progress } from '@rax-ds/ui';

import type { UploadLimits } from '@/types/models';

type FileFieldProps = {
    id: string;
    label: string;
    limits: UploadLimits;
    onFileChange: (file: File | null) => void;
    error?: string;
    /** Extra help shown before the limits. */
    hint?: string;
    /** Upload progress in percent. */
    progress?: number;
};

export function FileField({ id, label, limits, onFileChange, error, hint, progress }: FileFieldProps) {
    const limitText = `${limits.extensions.join(', ')}, up to ${limits.max_mb} MB.`;

    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Input
                id={id}
                size="sm"
                type="file"
                className="pt-2 file:mr-3 file:font-medium"
                accept={limits.extensions.map(extension => `.${extension}`).join(',')}
                aria-invalid={!!error}
                aria-describedby={`${id}-hint ${id}-error`}
                onChange={event => onFileChange(event.target.files?.[0] ?? null)}
            />
            <FieldDescription id={`${id}-hint`}>{hint ? `${hint} ${limitText}` : limitText}</FieldDescription>
            {progress !== undefined && <Progress value={progress} aria-label="Upload progress" />}
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

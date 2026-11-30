import { Field, FieldDescription, FieldError, FieldLabel, Progress } from '@rax-ds/ui';

import { FileDrop } from '@/components/form/file-drop';
import type { UploadLimits } from '@/types/models';

type FileFieldProps = {
    id: string;
    label: string;
    limits: UploadLimits;
    onFileChange: (file: File | null) => void;
    error?: string;
    hint?: string;
    /** Upload progress in percent. */
    progress?: number;
};

export function FileField({ id, label, limits, onFileChange, error, hint, progress }: FileFieldProps) {
    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <FileDrop
                id={id}
                extensions={limits.extensions}
                limitText={`${limits.extensions.join(', ')}, up to ${limits.max_mb} MB`}
                onFileChange={onFileChange}
                invalid={!!error}
                describedBy={`${id}-hint ${id}-error`}
            />
            {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
            {progress !== undefined && <Progress value={progress} aria-label="Upload progress" />}
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

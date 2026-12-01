import { Field, FieldDescription, FieldError, FieldLabel, Progress } from '@rax-ds/ui';

import { FileDrop } from '@/components/form/file-drop';
import { RequiredMark } from '@/components/form/required-mark';
import type { UploadLimits } from '@/types/models';

type FileFieldProps = {
    id: string;
    label: string;
    required?: boolean;
    limits: UploadLimits;
    onFileChange: (file: File | null) => void;
    error?: string;
    hint?: string;
    /** Upload progress in percent. */
    progress?: number;
};

export function FileField(props: FileFieldProps) {
    const { id, label, required, limits, onFileChange, error, hint, progress } = props;

    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>
                {label}
                {required && <RequiredMark />}
            </FieldLabel>
            <FileDrop
                id={id}
                extensions={limits.extensions}
                limitText={`${limits.extensions.join(', ')}, up to ${limits.max_mb} MB`}
                onFileChange={onFileChange}
                required={required}
                invalid={!!error}
                describedBy={`${id}-hint ${id}-error`}
            />
            {hint && <FieldDescription id={`${id}-hint`}>{hint}</FieldDescription>}
            {progress !== undefined && <Progress value={progress} aria-label="Upload progress" />}
            <FieldError id={`${id}-error`}>{error}</FieldError>
        </Field>
    );
}

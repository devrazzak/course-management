import { useForm } from '@inertiajs/react';
import { Button, FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { FileField } from '@/components/form/file-field';
import { store } from '@/routes/student/assignments/submission';
import type { UploadLimits } from '@/types/models';

type SubmitFormProps = { assignmentId: number; limits: UploadLimits; isReplacing: boolean };

export function SubmitForm({ assignmentId, limits, isReplacing }: SubmitFormProps) {
    const form = useForm<{ file: File | null }>({ file: null });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(store(assignmentId), { preserveScroll: true });
    };

    return (
        <form onSubmit={submit}>
            <FieldGroup>
                <FileField
                    id="file"
                    label={isReplacing ? 'New file' : 'Your file'}
                    hint={isReplacing ? 'The earlier file is replaced.' : undefined}
                    limits={limits}
                    onFileChange={file => form.setData('file', file)}
                    error={form.errors.file}
                    progress={form.progress?.percentage}
                />
                <Button type="submit" size="sm" className="self-start" loading={form.processing}>
                    {isReplacing ? 'Replace submission' : 'Submit'}
                </Button>
            </FieldGroup>
        </form>
    );
}

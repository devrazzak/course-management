import { useForm } from '@inertiajs/react';

import { DialogForm } from '@/components/form/dialog-form';
import { FileField } from '@/components/form/file-field';
import { SelectField } from '@/components/form/select-field';
import { dialogVisit } from '@/lib/visit';
import { store } from '@/routes/admin/students/import';
import type { Option, UploadLimits } from '@/types/models';

export function ImportStudentsForm({ batches, limits }: { batches: Option[]; limits: UploadLimits }) {
    const form = useForm<{ batch_id: string; file: File | null }>({ batch_id: '', file: null });

    return (
        <DialogForm
            submitLabel="Import"
            processing={form.processing}
            onSubmit={() => form.submit(store(), dialogVisit)}
        >
            <SelectField
                id="batch_id"
                label="Batch"
                required
                placeholder="Select a batch"
                options={batches}
                value={form.data.batch_id}
                onValueChange={value => form.setData('batch_id', value)}
                error={form.errors.batch_id}
            />
            <FileField
                id="file"
                label="CSV file"
                required
                hint="The first line must be name,university_id or name,university_id,email."
                limits={limits}
                onFileChange={file => form.setData('file', file)}
                error={form.errors.file}
                progress={form.progress?.percentage}
            />
        </DialogForm>
    );
}

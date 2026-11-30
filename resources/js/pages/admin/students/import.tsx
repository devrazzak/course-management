import { useForm } from '@inertiajs/react';
import { Button, FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { ImportResult, type ImportResultData } from '@/components/admin/import-result';
import { FileField } from '@/components/form/file-field';
import { SelectField } from '@/components/form/select-field';
import { PageHeader } from '@/components/page-header';
import { store } from '@/routes/admin/students/import';
import { index } from '@/routes/admin/users';
import type { Option, UploadLimits } from '@/types/models';

type StudentsImportProps = {
    batches: Option[];
    limits: UploadLimits;
    result: ImportResultData | null;
};

export default function StudentsImport({ batches, limits, result }: StudentsImportProps) {
    const form = useForm<{ batch_id: string; file: File | null }>({ batch_id: '', file: null });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(store());
    };

    return (
        <>
            <PageHeader
                title="Import students"
                description="Valid rows are added. Rows with a problem are skipped and listed."
                parents={[{ label: 'Users', href: index.url() }]}
            />
            <form onSubmit={submit} className="max-w-2xl rounded-xl border border-border bg-card p-6">
                <FieldGroup>
                    <SelectField
                        id="batch_id"
                        label="Batch"
                        placeholder="Select a batch"
                        options={batches}
                        value={form.data.batch_id}
                        onValueChange={value => form.setData('batch_id', value)}
                        error={form.errors.batch_id}
                    />
                    <FileField
                        id="file"
                        label="CSV file"
                        hint="The first line must be name,university_id or name,university_id,email."
                        limits={limits}
                        onFileChange={file => form.setData('file', file)}
                        error={form.errors.file}
                        progress={form.progress?.percentage}
                    />
                    <Button type="submit" size="sm" className="self-start" loading={form.processing}>
                        Import
                    </Button>
                </FieldGroup>
            </form>
            {result && <ImportResult result={result} />}
        </>
    );
}

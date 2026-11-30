import { useForm } from '@inertiajs/react';
import { FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { FormActions } from '@/components/form/form-actions';
import { SelectField } from '@/components/form/select-field';
import { PageHeader } from '@/components/page-header';
import { SubjectFields } from '@/components/subjects/subject-fields';
import { index, store } from '@/routes/teacher/subjects';
import type { Option } from '@/types/models';

export default function SubjectsCreate({ batches, terms }: { batches: Option[]; terms: Option[] }) {
    const form = useForm({
        batch_id: '',
        code: '',
        title: '',
        term: '',
        year: String(new Date().getFullYear()),
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(store());
    };

    return (
        <>
            <PageHeader
                title="Create subject"
                description="Every student of the batch will see the subject."
                parents={[{ label: 'Subjects', href: index.url() }]}
            />
            <form onSubmit={submit} className="max-w-2xl rounded-xl border border-border bg-card p-6">
                <FieldGroup>
                    <SelectField
                        id="batch_id"
                        label="Batch"
                        placeholder="Select a batch"
                        hint="Is the batch missing? Create it on the Batches page first."
                        options={batches}
                        value={form.data.batch_id}
                        onValueChange={value => form.setData('batch_id', value)}
                        error={form.errors.batch_id}
                    />
                    <SubjectFields
                        values={form.data}
                        onChange={(field, value) => form.setData(field, value)}
                        errors={form.errors}
                        terms={terms}
                    />
                    <FormActions submitLabel="Create subject" processing={form.processing} cancelUrl={index.url()} />
                </FieldGroup>
            </form>
        </>
    );
}

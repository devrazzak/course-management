import { useForm } from '@inertiajs/react';
import { FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { FormActions } from '@/components/form/form-actions';
import { PageHeader } from '@/components/page-header';
import { SubjectFields } from '@/components/subjects/subject-fields';
import { index, show, update } from '@/routes/teacher/subjects';
import type { Option, Subject } from '@/types/models';

export default function SubjectsEdit({ subject, terms }: { subject: Subject; terms: Option[] }) {
    const form = useForm({
        code: subject.code,
        title: subject.title,
        term: subject.term,
        year: String(subject.year),
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(update(subject.id));
    };

    return (
        <>
            <PageHeader
                title="Edit subject"
                description={`Taught to ${subject.batch_name}. The batch cannot be changed.`}
                parents={[
                    { label: 'Subjects', href: index.url() },
                    { label: subject.code, href: show.url(subject.id) },
                ]}
            />
            <form onSubmit={submit} className="max-w-2xl rounded-xl border border-border bg-card p-6">
                <FieldGroup>
                    <SubjectFields
                        values={form.data}
                        onChange={(field, value) => form.setData(field, value)}
                        errors={form.errors}
                        terms={terms}
                    />
                    <FormActions
                        submitLabel="Save subject"
                        processing={form.processing}
                        cancelUrl={show.url(subject.id)}
                    />
                </FieldGroup>
            </form>
        </>
    );
}

import { useForm } from '@inertiajs/react';
import { FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { AssignmentFields, type AssignmentFormData } from '@/components/assignments/assignment-fields';
import { FormActions } from '@/components/form/form-actions';
import { TextField } from '@/components/form/text-field';
import { PageHeader } from '@/components/page-header';
import { index, show } from '@/routes/teacher/subjects';
import { store } from '@/routes/teacher/subjects/assignments';
import type { Subject, UploadLimits } from '@/types/models';

type AssignmentsCreateProps = { subject: Subject; limits: UploadLimits };

export default function AssignmentsCreate({ subject, limits }: AssignmentsCreateProps) {
    const form = useForm<AssignmentFormData & { due_at: string }>({
        title: '',
        description: '',
        attachment: null,
        total_marks: '',
        allow_late: false,
        due_at: '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(store(subject.id));
    };

    return (
        <>
            <PageHeader
                title="Create assignment"
                parents={[
                    { label: 'Subjects', href: index.url() },
                    { label: subject.code, href: show.url(subject.id) },
                ]}
            />
            <form onSubmit={submit} className="max-w-2xl rounded-xl border border-border bg-card p-6">
                <FieldGroup>
                    <AssignmentFields
                        values={form.data}
                        onChange={changes => form.setData(data => ({ ...data, ...changes }))}
                        errors={form.errors}
                        limits={limits}
                        progress={form.progress?.percentage}
                    />
                    <TextField
                        id="due_at"
                        label="Deadline"
                        type="datetime-local"
                        hint="It can be extended later, but not moved earlier."
                        value={form.data.due_at}
                        onValueChange={value => form.setData('due_at', value)}
                        error={form.errors.due_at}
                    />
                    <FormActions
                        submitLabel="Create assignment"
                        processing={form.processing}
                        cancelUrl={show.url(subject.id)}
                    />
                </FieldGroup>
            </form>
        </>
    );
}

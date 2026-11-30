import { useForm } from '@inertiajs/react';
import { FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { AssignmentFields, type AssignmentFormData } from '@/components/assignments/assignment-fields';
import { FormActions } from '@/components/form/form-actions';
import { PageHeader } from '@/components/page-header';
import { show, update } from '@/routes/teacher/assignments';
import { index, show as showSubject } from '@/routes/teacher/subjects';
import type { Assignment, Subject, UploadLimits } from '@/types/models';

type AssignmentsEditProps = { subject: Subject; assignment: Assignment; limits: UploadLimits };

export default function AssignmentsEdit({ subject, assignment, limits }: AssignmentsEditProps) {
    const form = useForm<AssignmentFormData>({
        title: assignment.title,
        description: assignment.description ?? '',
        attachment: null,
        total_marks: String(assignment.total_marks),
        allow_late: assignment.allow_late,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        // PHP reads uploaded files only from POST requests
        form.transform(data => ({ ...data, _method: 'put' }));
        form.post(update.url(assignment.id));
    };

    return (
        <>
            <PageHeader
                title="Edit assignment"
                description="Use Extend deadline on the assignment page to change the deadline."
                parents={[
                    { label: 'Subjects', href: index.url() },
                    { label: subject.code, href: showSubject.url(subject.id) },
                    { label: assignment.title, href: show.url(assignment.id) },
                ]}
            />
            <form onSubmit={submit} className="max-w-2xl rounded-xl border border-border bg-card p-6">
                <FieldGroup>
                    <AssignmentFields
                        values={form.data}
                        onChange={changes => form.setData(data => ({ ...data, ...changes }))}
                        errors={form.errors}
                        limits={limits}
                        attachmentHint={assignment.has_attachment ? 'Leave empty to keep the current file.' : undefined}
                        progress={form.progress?.percentage}
                    />
                    <FormActions
                        submitLabel="Save assignment"
                        processing={form.processing}
                        cancelUrl={show.url(assignment.id)}
                    />
                </FieldGroup>
            </form>
        </>
    );
}

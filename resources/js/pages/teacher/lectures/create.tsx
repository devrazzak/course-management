import { useForm } from '@inertiajs/react';
import { FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { FormActions } from '@/components/form/form-actions';
import { LectureFields, type LectureFormData } from '@/components/lectures/lecture-fields';
import { PageHeader } from '@/components/page-header';
import { index, show } from '@/routes/teacher/subjects';
import { store } from '@/routes/teacher/subjects/lectures';
import type { Subject, UploadLimits } from '@/types/models';

type LecturesCreateProps = { subject: Subject; nextNumber: number; limits: UploadLimits };

export default function LecturesCreate({ subject, nextNumber, limits }: LecturesCreateProps) {
    const form = useForm<LectureFormData>({
        lecture_no: String(nextNumber),
        title: '',
        description: '',
        file: null,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(store(subject.id));
    };

    return (
        <>
            <PageHeader
                title="Upload lecture"
                parents={[
                    { label: 'Subjects', href: index.url() },
                    { label: subject.code, href: show.url(subject.id) },
                ]}
            />
            <form onSubmit={submit} className="max-w-2xl rounded-xl border border-border bg-card p-6">
                <FieldGroup>
                    <LectureFields
                        values={form.data}
                        onChange={changes => form.setData(data => ({ ...data, ...changes }))}
                        errors={form.errors}
                        limits={limits}
                        progress={form.progress?.percentage}
                    />
                    <FormActions
                        submitLabel="Upload lecture"
                        processing={form.processing}
                        cancelUrl={show.url(subject.id)}
                    />
                </FieldGroup>
            </form>
        </>
    );
}

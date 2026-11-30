import { useForm } from '@inertiajs/react';
import { FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { FormActions } from '@/components/form/form-actions';
import { LectureFields, type LectureFormData } from '@/components/lectures/lecture-fields';
import { PageHeader } from '@/components/page-header';
import { update } from '@/routes/teacher/lectures';
import { index, show } from '@/routes/teacher/subjects';
import type { Lecture, Subject, UploadLimits } from '@/types/models';

type LecturesEditProps = { subject: Subject; lecture: Lecture; limits: UploadLimits };

export default function LecturesEdit({ subject, lecture, limits }: LecturesEditProps) {
    const form = useForm<LectureFormData>({
        lecture_no: String(lecture.lecture_no),
        title: lecture.title,
        description: lecture.description ?? '',
        file: null,
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        // PHP reads uploaded files only from POST requests
        form.transform(data => ({ ...data, _method: 'put' }));
        form.post(update.url(lecture.id));
    };

    return (
        <>
            <PageHeader
                title="Edit lecture"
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
                        fileHint="Leave empty to keep the current file."
                        progress={form.progress?.percentage}
                    />
                    <FormActions
                        submitLabel="Save lecture"
                        processing={form.processing}
                        cancelUrl={show.url(subject.id)}
                    />
                </FieldGroup>
            </form>
        </>
    );
}

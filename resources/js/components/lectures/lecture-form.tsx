import { useForm } from '@inertiajs/react';

import { DialogForm } from '@/components/form/dialog-form';
import { LectureFields, type LectureFormData } from '@/components/lectures/lecture-fields';
import { dialogVisit } from '@/lib/visit';
import { update } from '@/routes/teacher/lectures';
import { store } from '@/routes/teacher/subjects/lectures';
import type { Lecture, Option, UploadLimits } from '@/types/models';

type UploadLectureFormProps = { subjectId: number; exams: Option[]; nextNumber: number; limits: UploadLimits };

export function UploadLectureForm({ subjectId, exams, nextNumber, limits }: UploadLectureFormProps) {
    const form = useForm<LectureFormData>({
        exam: '',
        lecture_no: String(nextNumber),
        title: '',
        description: '',
        file: null,
    });

    return (
        <DialogForm
            submitLabel="Upload lecture"
            processing={form.processing}
            onSubmit={() => form.submit(store(subjectId), dialogVisit)}
        >
            <LectureFields
                values={form.data}
                onChange={changes => form.setData(data => ({ ...data, ...changes }))}
                errors={form.errors}
                exams={exams}
                limits={limits}
                fileRequired
                progress={form.progress?.percentage}
            />
        </DialogForm>
    );
}

export function EditLectureForm({
    lecture,
    exams,
    limits,
}: {
    lecture: Lecture;
    exams: Option[];
    limits: UploadLimits;
}) {
    const form = useForm<LectureFormData>({
        exam: lecture.exam,
        lecture_no: String(lecture.lecture_no),
        title: lecture.title,
        description: lecture.description ?? '',
        file: null,
    });

    const submit = () => {
        // PHP reads uploaded files only from POST requests
        form.transform(data => ({ ...data, _method: 'put' }));
        form.post(update.url(lecture.id), dialogVisit);
    };

    return (
        <DialogForm submitLabel="Save lecture" processing={form.processing} onSubmit={submit}>
            <LectureFields
                values={form.data}
                onChange={changes => form.setData(data => ({ ...data, ...changes }))}
                errors={form.errors}
                exams={exams}
                limits={limits}
                fileHint="Leave empty to keep the current file."
                progress={form.progress?.percentage}
            />
        </DialogForm>
    );
}

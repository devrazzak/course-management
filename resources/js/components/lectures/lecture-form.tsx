import { useForm } from '@inertiajs/react';

import { DialogForm } from '@/components/form/dialog-form';
import { LectureFields, type LectureFormData } from '@/components/lectures/lecture-fields';
import { dialogVisit } from '@/lib/visit';
import { update } from '@/routes/teacher/lectures';
import { store } from '@/routes/teacher/subjects/lectures';
import type { Lecture, UploadLimits } from '@/types/models';

type UploadLectureFormProps = { subjectId: number; nextNumber: number; limits: UploadLimits };

export function UploadLectureForm({ subjectId, nextNumber, limits }: UploadLectureFormProps) {
    const form = useForm<LectureFormData>({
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
                limits={limits}
                progress={form.progress?.percentage}
            />
        </DialogForm>
    );
}

export function EditLectureForm({ lecture, limits }: { lecture: Lecture; limits: UploadLimits }) {
    const form = useForm<LectureFormData>({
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
                limits={limits}
                fileHint="Leave empty to keep the current file."
                progress={form.progress?.percentage}
            />
        </DialogForm>
    );
}

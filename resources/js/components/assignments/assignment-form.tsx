import { useForm } from '@inertiajs/react';

import { AssignmentFields, type AssignmentFormData } from '@/components/assignments/assignment-fields';
import { DialogForm } from '@/components/form/dialog-form';
import { TextField } from '@/components/form/text-field';
import { dialogVisit } from '@/lib/visit';
import { update } from '@/routes/teacher/assignments';
import { store } from '@/routes/teacher/subjects/assignments';
import type { Assignment, Option, UploadLimits } from '@/types/models';

type CreateAssignmentFormProps = { subjectId: number; exams: Option[]; limits: UploadLimits };

export function CreateAssignmentForm({ subjectId, exams, limits }: CreateAssignmentFormProps) {
    const form = useForm<AssignmentFormData & { due_at: string }>({
        exam: '',
        title: '',
        description: '',
        attachment: null,
        total_marks: '',
        allow_late: false,
        due_at: '',
    });

    return (
        <DialogForm
            submitLabel="Create assignment"
            processing={form.processing}
            onSubmit={() => form.submit(store(subjectId), dialogVisit)}
        >
            <AssignmentFields
                values={form.data}
                onChange={changes => form.setData(data => ({ ...data, ...changes }))}
                errors={form.errors}
                exams={exams}
                limits={limits}
                progress={form.progress?.percentage}
                deadline={
                    <TextField
                        id="due_at"
                        label="Deadline"
                        required
                        type="datetime-local"
                        hint="It can be extended later, but not moved earlier."
                        value={form.data.due_at}
                        onValueChange={value => form.setData('due_at', value)}
                        error={form.errors.due_at}
                    />
                }
            />
        </DialogForm>
    );
}

type EditAssignmentFormProps = { assignment: Assignment; exams: Option[]; limits: UploadLimits };

export function EditAssignmentForm({ assignment, exams, limits }: EditAssignmentFormProps) {
    const form = useForm<AssignmentFormData>({
        exam: assignment.exam,
        title: assignment.title,
        description: assignment.description ?? '',
        attachment: null,
        total_marks: String(assignment.total_marks),
        allow_late: assignment.allow_late,
    });

    const submit = () => {
        // PHP reads uploaded files only from POST requests
        form.transform(data => ({ ...data, _method: 'put' }));
        form.post(update.url(assignment.id), dialogVisit);
    };

    return (
        <DialogForm submitLabel="Save assignment" processing={form.processing} onSubmit={submit}>
            <AssignmentFields
                values={form.data}
                onChange={changes => form.setData(data => ({ ...data, ...changes }))}
                errors={form.errors}
                exams={exams}
                limits={limits}
                attachmentHint={assignment.has_attachment ? 'Leave empty to keep the current file.' : undefined}
                progress={form.progress?.percentage}
            />
        </DialogForm>
    );
}

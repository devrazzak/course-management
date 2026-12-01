import { useForm } from '@inertiajs/react';

import { DialogForm } from '@/components/form/dialog-form';
import { SelectField } from '@/components/form/select-field';
import { SubjectFields } from '@/components/subjects/subject-fields';
import { dialogVisit } from '@/lib/visit';
import { store, update } from '@/routes/teacher/subjects';
import type { Option, Subject } from '@/types/models';

type CreateSubjectFormProps = {
    terms: Option[];
    /** The batches to choose from; left out when the batch is already known. */
    batches?: Option[];
    batchId?: number;
    /** Set for the admin, who chooses who teaches the subject. */
    teachers?: Option[];
};

export function CreateSubjectForm({ terms, batches, batchId, teachers }: CreateSubjectFormProps) {
    const form = useForm({
        teacher_id: '',
        batch_id: batchId ? String(batchId) : '',
        code: '',
        title: '',
        term: '',
        year: String(new Date().getFullYear()),
    });

    return (
        <DialogForm
            submitLabel="Create subject"
            processing={form.processing}
            onSubmit={() => form.submit(store(), dialogVisit)}
        >
            {batches && (
                <SelectField
                    id="batch_id"
                    label="Batch"
                    required
                    placeholder="Select a batch"
                    hint="Is the batch missing? Create it on the Batches page first."
                    options={batches}
                    value={form.data.batch_id}
                    onValueChange={value => form.setData('batch_id', value)}
                    error={form.errors.batch_id}
                />
            )}
            {teachers && (
                <SelectField
                    id="teacher_id"
                    label="Teacher"
                    required
                    placeholder="Select a teacher"
                    options={teachers}
                    value={form.data.teacher_id}
                    onValueChange={value => form.setData('teacher_id', value)}
                    error={form.errors.teacher_id}
                />
            )}
            <SubjectFields
                values={form.data}
                onChange={(field, value) => form.setData(field, value)}
                errors={form.errors}
                terms={terms}
            />
        </DialogForm>
    );
}

export function EditSubjectForm({ subject, terms }: { subject: Subject; terms: Option[] }) {
    const form = useForm({
        code: subject.code,
        title: subject.title,
        term: subject.term,
        year: String(subject.year),
    });

    return (
        <DialogForm
            submitLabel="Save subject"
            processing={form.processing}
            onSubmit={() => form.submit(update(subject.id), dialogVisit)}
        >
            <SubjectFields
                values={form.data}
                onChange={(field, value) => form.setData(field, value)}
                errors={form.errors}
                terms={terms}
            />
        </DialogForm>
    );
}

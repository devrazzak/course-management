import { CheckboxField } from '@/components/form/checkbox-field';
import { FileField } from '@/components/form/file-field';
import { SelectField } from '@/components/form/select-field';
import { TextField } from '@/components/form/text-field';
import { TextareaField } from '@/components/form/textarea-field';
import type { Option, UploadLimits } from '@/types/models';

export type AssignmentFormData = {
    exam: string;
    title: string;
    description: string;
    attachment: File | null;
    total_marks: string;
    allow_late: boolean;
};

type AssignmentFieldsProps = {
    values: AssignmentFormData;
    onChange: (changes: Partial<AssignmentFormData>) => void;
    errors: Partial<Record<keyof AssignmentFormData, string>>;
    exams: Option[];
    limits: UploadLimits;
    attachmentHint?: string;
    progress?: number;
};

export function AssignmentFields({
    values,
    onChange,
    errors,
    exams,
    limits,
    attachmentHint,
    progress,
}: AssignmentFieldsProps) {
    return (
        <>
            <SelectField
                id="exam"
                label="Exam"
                placeholder="Midterm or Final"
                options={exams}
                value={values.exam}
                onValueChange={exam => onChange({ exam })}
                error={errors.exam}
            />
            <TextField
                id="title"
                label="Title"
                value={values.title}
                onValueChange={title => onChange({ title })}
                error={errors.title}
            />
            <TextareaField
                id="description"
                label="Instructions (optional)"
                value={values.description}
                onValueChange={description => onChange({ description })}
                error={errors.description}
            />
            <FileField
                id="attachment"
                label="Question file (optional)"
                hint={attachmentHint}
                limits={limits}
                onFileChange={attachment => onChange({ attachment })}
                error={errors.attachment}
                progress={progress}
            />
            <TextField
                id="total_marks"
                label="Total marks"
                type="number"
                value={values.total_marks}
                onValueChange={total_marks => onChange({ total_marks })}
                error={errors.total_marks}
            />
            <CheckboxField
                id="allow_late"
                label="Allow late submissions"
                hint="Students can submit after the deadline. Their work is marked as late."
                checked={values.allow_late}
                onCheckedChange={allow_late => onChange({ allow_late })}
                error={errors.allow_late}
            />
        </>
    );
}

import { FieldGroup } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { ChoiceField } from '@/components/form/choice-field';
import { FileField } from '@/components/form/file-field';
import { SwitchField } from '@/components/form/switch-field';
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
    /** Only for a new assignment; later the deadline can only be extended. */
    deadline?: ReactNode;
    progress?: number;
};

export function AssignmentFields({
    values,
    onChange,
    errors,
    exams,
    limits,
    attachmentHint,
    deadline,
    progress,
}: AssignmentFieldsProps) {
    return (
        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-0">
            <FieldGroup className="md:pr-6">
                <TextField
                    id="title"
                    label="Title"
                    required
                    placeholder="e.g. Mid term assignment"
                    value={values.title}
                    onValueChange={title => onChange({ title })}
                    error={errors.title}
                />
                <TextareaField
                    id="description"
                    label="Instructions (optional)"
                    placeholder="e.g. What to answer and which file to upload"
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
            </FieldGroup>
            <FieldGroup className="md:border-l md:border-border md:pl-6">
                <ChoiceField
                    id="exam"
                    label="Exam"
                    required
                    options={exams}
                    value={values.exam}
                    onValueChange={exam => onChange({ exam })}
                    error={errors.exam}
                />
                <TextField
                    id="total_marks"
                    label="Total marks"
                    required
                    placeholder="e.g. 20"
                    type="number"
                    value={values.total_marks}
                    onValueChange={total_marks => onChange({ total_marks })}
                    error={errors.total_marks}
                />
                {deadline}
                <SwitchField
                    id="allow_late"
                    label="Allow late submissions"
                    hint="Late work is marked as late."
                    checked={values.allow_late}
                    onCheckedChange={allow_late => onChange({ allow_late })}
                    error={errors.allow_late}
                />
            </FieldGroup>
        </div>
    );
}

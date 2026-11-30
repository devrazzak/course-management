import { FileField } from '@/components/form/file-field';
import { SelectField } from '@/components/form/select-field';
import { TextField } from '@/components/form/text-field';
import { TextareaField } from '@/components/form/textarea-field';
import type { Option, UploadLimits } from '@/types/models';

export type LectureFormData = {
    exam: string;
    lecture_no: string;
    title: string;
    description: string;
    file: File | null;
};

type LectureFieldsProps = {
    values: LectureFormData;
    onChange: (changes: Partial<LectureFormData>) => void;
    errors: Partial<Record<keyof LectureFormData, string>>;
    exams: Option[];
    limits: UploadLimits;
    fileHint?: string;
    progress?: number;
};

export function LectureFields({ values, onChange, errors, exams, limits, fileHint, progress }: LectureFieldsProps) {
    return (
        <>
            <SelectField
                id="exam"
                label="Exam"
                placeholder="Mid Term or Final"
                options={exams}
                value={values.exam}
                onValueChange={exam => onChange({ exam })}
                error={errors.exam}
            />
            <TextField
                id="lecture_no"
                label="Lecture number"
                type="number"
                value={values.lecture_no}
                onValueChange={value => onChange({ lecture_no: value })}
                error={errors.lecture_no}
            />
            <TextField
                id="title"
                label="Title"
                value={values.title}
                onValueChange={value => onChange({ title: value })}
                error={errors.title}
            />
            <TextareaField
                id="description"
                label="Description (optional)"
                value={values.description}
                onValueChange={value => onChange({ description: value })}
                error={errors.description}
            />
            <FileField
                id="file"
                label="File"
                hint={fileHint}
                limits={limits}
                onFileChange={file => onChange({ file })}
                error={errors.file}
                progress={progress}
            />
        </>
    );
}

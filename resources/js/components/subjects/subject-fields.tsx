import { SelectField } from '@/components/form/select-field';
import { TextField } from '@/components/form/text-field';
import type { Option } from '@/types/models';

type SubjectFieldValues = { code: string; title: string; term: string; year: string };

type SubjectFieldsProps = {
    values: SubjectFieldValues;
    onChange: (field: keyof SubjectFieldValues, value: string) => void;
    errors: Partial<Record<keyof SubjectFieldValues, string>>;
    terms: Option[];
};

export function SubjectFields({ values, onChange, errors, terms }: SubjectFieldsProps) {
    return (
        <>
            <TextField
                id="code"
                label="Course code"
                required
                placeholder="e.g. CSE-4205"
                value={values.code}
                onValueChange={value => onChange('code', value)}
                error={errors.code}
            />
            <TextField
                id="title"
                label="Title"
                required
                placeholder="e.g. System Analysis and Design"
                value={values.title}
                onValueChange={value => onChange('title', value)}
                error={errors.title}
            />
            <div className="grid gap-5 sm:grid-cols-2">
                <SelectField
                    id="term"
                    label="Term"
                    required
                    placeholder="Select a term"
                    options={terms}
                    value={values.term}
                    onValueChange={value => onChange('term', value)}
                    error={errors.term}
                />
                <TextField
                    id="year"
                    label="Year"
                    required
                    placeholder="e.g. 2026"
                    type="number"
                    value={values.year}
                    onValueChange={value => onChange('year', value)}
                    error={errors.year}
                />
            </div>
        </>
    );
}

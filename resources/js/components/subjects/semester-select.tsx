import { router } from '@inertiajs/react';
import { OptionSelect } from '@rax-ds/ui';

import type { Option } from '@/types/models';

type SemesterSelectProps = {
    semesters: Option[];
    semester: string | null;
    indexUrl: (options: { query: { semester: string } }) => string;
};

export function SemesterSelect({ semesters, semester, indexUrl }: SemesterSelectProps) {
    if (!semester) {
        return null;
    }

    return (
        <OptionSelect
            size="sm"
            className="w-48 bg-card"
            aria-label="Semester"
            options={semesters}
            value={semester}
            onValueChange={value => router.visit(indexUrl({ query: { semester: value } }), { replace: true })}
        />
    );
}

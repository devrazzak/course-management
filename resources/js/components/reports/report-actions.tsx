import { Button } from '@rax-ds/ui';

import { SemesterSelect } from '@/components/subjects/semester-select';
import type { Option } from '@/types/models';

type ReportActionsProps = {
    semesters: Option[];
    semester: string | null;
    pageUrl: (options: { query: { semester: string } }) => string;
    exportUrl: (options: { query: { semester: string } }) => string;
};

export function ReportActions({ semesters, semester, pageUrl, exportUrl }: ReportActionsProps) {
    if (!semester) {
        return null;
    }

    return (
        <>
            <SemesterSelect semesters={semesters} semester={semester} indexUrl={pageUrl} />
            <Button asChild size="sm">
                <a href={exportUrl({ query: { semester } })}>Export CSV</a>
            </Button>
        </>
    );
}

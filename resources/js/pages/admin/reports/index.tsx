import { Button } from '@rax-ds/ui';

import { ReportGrid } from '@/components/admin/report-grid';
import { PageHeader } from '@/components/page-header';
import { SemesterSelect } from '@/components/subjects/semester-select';
import { exportMethod, index } from '@/routes/admin/reports';
import type { Option, SubjectReport } from '@/types/models';

type ReportsIndexProps = {
    semesters: Option[];
    semester: string | null;
    subjects: SubjectReport[];
};

export default function ReportsIndex({ semesters, semester, subjects }: ReportsIndexProps) {
    return (
        <>
            <PageHeader
                title="Reports"
                description="Activity of every subject in a semester, archived subjects included."
                actions={
                    semester && (
                        <>
                            <SemesterSelect semesters={semesters} semester={semester} indexUrl={index.url} />
                            <Button asChild size="sm">
                                <a href={exportMethod.url({ query: { semester } })}>Export CSV</a>
                            </Button>
                        </>
                    )
                }
            />
            <ReportGrid subjects={subjects} />
        </>
    );
}

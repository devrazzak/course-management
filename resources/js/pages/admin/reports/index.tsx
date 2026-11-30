import { Button } from '@rax-ds/ui';

import { DataTable, type Column } from '@/components/data-table';
import { PageHeader } from '@/components/page-header';
import { SemesterSelect } from '@/components/subjects/semester-select';
import { exportMethod, index } from '@/routes/admin/reports';
import type { Option, SubjectReport } from '@/types/models';

type ReportsIndexProps = {
    semesters: Option[];
    semester: string | null;
    subjects: SubjectReport[];
};

const columns: Column<SubjectReport>[] = [
    { header: 'Code', cell: subject => subject.code },
    { header: 'Title', cell: subject => <span className="font-medium">{subject.title}</span> },
    { header: 'Batch', cell: subject => subject.batch_name },
    { header: 'Teacher', cell: subject => subject.teacher_name },
    { header: 'Lectures', cell: subject => subject.lectures_count },
    { header: 'Assignments', cell: subject => subject.assignments_count },
    { header: 'Submissions', cell: subject => subject.submissions_count },
    { header: 'Graded', cell: subject => subject.graded_count },
];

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
            <DataTable columns={columns} rows={subjects} rowKey={subject => subject.id} empty="No subjects yet." />
        </>
    );
}

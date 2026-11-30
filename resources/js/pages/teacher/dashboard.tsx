import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { StatCards } from '@/components/dashboard/stat-cards';
import { DataTable, type Column } from '@/components/data-table';
import { PageHeader } from '@/components/page-header';
import { SectionHeader } from '@/components/section-header';
import { formatDateTime } from '@/lib/date';
import { show } from '@/routes/teacher/assignments';
import { index as subjects } from '@/routes/teacher/subjects';
import type { Assignment } from '@/types/models';

type TeacherDashboardProps = {
    stats: { subjects: number; open_assignments: number; ungraded_submissions: number };
    toGrade: Assignment[];
};

const columns: Column<Assignment>[] = [
    { header: 'Subject', cell: assignment => assignment.subject_code },
    { header: 'Assignment', cell: assignment => <span className="font-medium">{assignment.title}</span> },
    { header: 'Deadline', cell: assignment => formatDateTime(assignment.due_at) },
    { header: 'To grade', cell: assignment => assignment.ungraded_count },
    {
        header: 'Actions',
        align: 'right',
        cell: assignment => (
            <Button asChild variant="surface" size="xs">
                <Link href={show(assignment.id)}>Open</Link>
            </Button>
        ),
    },
];

export default function TeacherDashboard({ stats, toGrade }: TeacherDashboardProps) {
    return (
        <>
            <PageHeader title="Dashboard" />
            <StatCards
                stats={[
                    { label: 'Active subjects', value: stats.subjects, href: subjects.url() },
                    { label: 'Open assignments', value: stats.open_assignments },
                    { label: 'Submissions to grade', value: stats.ungraded_submissions },
                ]}
            />
            <section className="flex flex-col gap-4">
                <SectionHeader title="Waiting for grading" />
                <DataTable
                    columns={columns}
                    rows={toGrade}
                    rowKey={assignment => assignment.id}
                    empty="Every submission is graded."
                />
            </section>
        </>
    );
}

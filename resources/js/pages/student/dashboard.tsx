import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { StatCards } from '@/components/dashboard/stat-cards';
import { DataTable, type Column } from '@/components/data-table';
import { PageHeader } from '@/components/page-header';
import { SectionHeader } from '@/components/section-header';
import { formatDate, formatDateTime } from '@/lib/date';
import { show } from '@/routes/student/assignments';
import { index as subjects } from '@/routes/student/subjects';
import type { GradedSubmission, StudentAssignment } from '@/types/models';

type StudentDashboardProps = {
    stats: { subjects: number; pending_assignments: number; graded_submissions: number };
    pending: StudentAssignment[];
    recentMarks: GradedSubmission[];
};

const pendingColumns: Column<StudentAssignment>[] = [
    { header: 'Subject', cell: assignment => assignment.subject_code },
    { header: 'Assignment', cell: assignment => <span className="font-medium">{assignment.title}</span> },
    { header: 'Deadline', cell: assignment => formatDateTime(assignment.due_at) },
    { header: 'Actions', align: 'right', cell: assignment => <OpenButton assignmentId={assignment.id} /> },
];

const markColumns: Column<GradedSubmission>[] = [
    { header: 'Subject', cell: submission => submission.subject_code },
    { header: 'Assignment', cell: submission => <span className="font-medium">{submission.assignment_title}</span> },
    { header: 'Marks', cell: submission => `${submission.marks} / ${submission.total_marks}` },
    { header: 'Graded', cell: submission => formatDate(submission.graded_at) },
    { header: 'Actions', align: 'right', cell: submission => <OpenButton assignmentId={submission.assignment_id} /> },
];

export default function StudentDashboard({ stats, pending, recentMarks }: StudentDashboardProps) {
    return (
        <>
            <PageHeader title="Dashboard" />
            <StatCards
                stats={[
                    { label: 'Subjects', value: stats.subjects, href: subjects.url() },
                    { label: 'Pending assignments', value: stats.pending_assignments },
                    { label: 'Graded submissions', value: stats.graded_submissions },
                ]}
            />
            <section className="flex flex-col gap-4">
                <SectionHeader title="Pending assignments" />
                <DataTable
                    columns={pendingColumns}
                    rows={pending}
                    rowKey={assignment => assignment.id}
                    empty="Nothing to submit right now."
                />
            </section>
            <section className="flex flex-col gap-4">
                <SectionHeader title="Recent marks" />
                <DataTable
                    columns={markColumns}
                    rows={recentMarks}
                    rowKey={submission => submission.id}
                    empty="No marks yet."
                />
            </section>
        </>
    );
}

function OpenButton({ assignmentId }: { assignmentId: number }) {
    return (
        <Button asChild variant="surface" size="xs">
            <Link href={show(assignmentId)}>Open</Link>
        </Button>
    );
}

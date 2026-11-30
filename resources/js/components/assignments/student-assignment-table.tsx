import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { DataTable, type Column } from '@/components/data-table';
import { SubmissionStatusBadge } from '@/components/submissions/submission-status-badge';
import { formatDateTime } from '@/lib/date';
import { show } from '@/routes/student/assignments';
import type { StudentAssignment } from '@/types/models';

const columns: Column<StudentAssignment>[] = [
    {
        header: 'Title',
        cell: assignment => (
            <span className="block max-w-xl min-w-56 font-medium whitespace-normal">{assignment.title}</span>
        ),
    },
    { header: 'Deadline', cell: assignment => formatDateTime(assignment.due_at) },
    { header: 'Status', cell: assignment => <SubmissionStatusBadge status={assignment.status} /> },
    { header: 'Marks', cell: assignment => `${assignment.marks ?? '–'} / ${assignment.total_marks}` },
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

export function StudentAssignmentTable({ assignments }: { assignments: StudentAssignment[] }) {
    return (
        <DataTable
            columns={columns}
            rows={assignments}
            rowKey={assignment => assignment.id}
            empty="No assignments yet."
        />
    );
}

import { Link } from '@inertiajs/react';
import { Badge, Button } from '@rax-ds/ui';

import { DataTable, type Column } from '@/components/data-table';
import { formatDateTime } from '@/lib/date';
import { show } from '@/routes/teacher/assignments';
import type { Assignment } from '@/types/models';

const columns: Column<Assignment>[] = [
    {
        header: 'Title',
        cell: assignment => (
            <span className="block max-w-xl min-w-56 font-medium whitespace-normal">{assignment.title}</span>
        ),
    },
    {
        header: 'Deadline',
        cell: assignment => (
            <span className="flex items-center gap-2">
                {formatDateTime(assignment.due_at)}
                {assignment.is_closed && (
                    <Badge size="sm" variant="secondary">
                        Closed
                    </Badge>
                )}
            </span>
        ),
    },
    { header: 'Marks', cell: assignment => assignment.total_marks },
    { header: 'Submissions', cell: assignment => assignment.submissions_count },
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

export function AssignmentTable({ assignments }: { assignments: Assignment[] }) {
    return (
        <DataTable
            columns={columns}
            rows={assignments}
            rowKey={assignment => assignment.id}
            empty="No assignments yet. Create the first one."
        />
    );
}

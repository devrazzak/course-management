import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { DataTable, type Column } from '@/components/data-table';
import { PageHeader } from '@/components/page-header';
import { Pagination } from '@/components/pagination';
import { UserStatusBadge } from '@/components/user-status-badge';
import type { Batch, Paginated, Student } from '@/types/models';
import type { RouteDefinition } from '@/wayfinder';

export type BatchDetailsProps = {
    batch: Batch;
    students: Paginated<Student>;
    canDelete: boolean;
};

type BatchDetailsRoutes = { indexUrl: string; destroy: RouteDefinition<'delete'> };

const columns: Column<Student>[] = [
    { header: 'University ID', cell: student => student.university_id },
    { header: 'Name', cell: student => <span className="font-medium">{student.name}</span> },
    { header: 'Email', cell: student => student.email ?? '–' },
    { header: 'Status', cell: student => <UserStatusBadge status={student.status} /> },
];

export function BatchDetails({
    batch,
    students,
    canDelete,
    indexUrl,
    destroy,
}: BatchDetailsProps & BatchDetailsRoutes) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    const confirmDelete = () =>
        setConfirmation({
            title: `Delete ${batch.name}?`,
            description: 'The batch has no students or subjects.',
            confirmLabel: 'Delete',
            action: destroy,
            destructive: true,
        });

    return (
        <>
            <PageHeader
                title={batch.name}
                bannerId={batch.id}
                description={`${students.meta.total} students, created by ${batch.creator_name}`}
                parents={[{ label: 'Batches', href: indexUrl }]}
                actions={
                    canDelete && (
                        <Button variant="destructive" size="sm" onClick={confirmDelete}>
                            Delete batch
                        </Button>
                    )
                }
            />
            <DataTable
                columns={columns}
                rows={students.data}
                rowKey={student => student.id}
                empty="This batch has no students yet. The admin adds them."
            />
            <Pagination links={students.links} meta={students.meta} />
            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
        </>
    );
}

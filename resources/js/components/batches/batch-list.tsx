import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { DataTable, type Column } from '@/components/data-table';
import { Pagination } from '@/components/pagination';
import type { Batch, Paginated } from '@/types/models';

type BatchListProps = {
    batches: Paginated<Batch>;
    showUrl: (batchId: number) => string;
    empty: string;
};

export function BatchList({ batches, showUrl, empty }: BatchListProps) {
    const columns: Column<Batch>[] = [
        { header: 'Batch', cell: batch => <span className="font-medium">{batch.name}</span> },
        { header: 'Students', cell: batch => batch.students_count },
        { header: 'Subjects', cell: batch => batch.subjects_count },
        { header: 'Created by', cell: batch => batch.creator_name },
        {
            header: 'Actions',
            align: 'right',
            cell: batch => (
                <Button asChild variant="surface" size="xs">
                    <Link href={showUrl(batch.id)}>View students</Link>
                </Button>
            ),
        },
    ];

    return (
        <>
            <DataTable columns={columns} rows={batches.data} rowKey={batch => batch.id} empty={empty} />
            <Pagination links={batches.links} meta={batches.meta} />
        </>
    );
}

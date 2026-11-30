import { Button } from '@rax-ds/ui';
import { useState, type ReactNode } from 'react';

import { BannerHeader } from '@/components/banner-header';
import type { BannerStat } from '@/components/banner-stats';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import type { Batch, Paginated, Student } from '@/types/models';
import type { RouteDefinition } from '@/wayfinder';

export type BatchDetailsProps = {
    batch: Batch;
    students: Paginated<Student>;
    canDelete: boolean;
};

type BatchDetailsExtras = {
    indexUrl: string;
    destroy: RouteDefinition<'delete'>;
    stats: BannerStat[];
    children: ReactNode;
};

export function BatchDetails({
    batch,
    canDelete,
    indexUrl,
    destroy,
    stats,
    children,
}: BatchDetailsProps & BatchDetailsExtras) {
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
            <BannerHeader
                id={batch.id}
                code={batch.name}
                title={batch.name}
                person={batch.creator_name}
                detail="Created this batch"
                stats={stats}
                parents={[{ label: 'Batches', href: indexUrl }]}
                actions={
                    canDelete && (
                        <Button variant="destructive" size="sm" onClick={confirmDelete}>
                            Delete batch
                        </Button>
                    )
                }
            />
            {children}
            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
        </>
    );
}

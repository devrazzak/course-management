import type { ReactNode } from 'react';

import { BannerHeader } from '@/components/banner-header';
import type { BannerStat } from '@/components/banner-stats';
import { DeleteBatchButton } from '@/components/batches/delete-batch-button';
import type { Batch, BatchContents, Paginated, Student } from '@/types/models';
import type { RouteDefinition } from '@/wayfinder';

export type BatchDetailsProps = {
    batch: Batch;
    students: Paginated<Student>;
    canDelete: boolean;
    contents?: BatchContents;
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
    contents,
    indexUrl,
    destroy,
    stats,
    children,
}: BatchDetailsProps & BatchDetailsExtras) {
    return (
        <>
            <BannerHeader
                id={batch.id}
                code={batch.name}
                title={batch.name}
                person={batch.creator_name}
                personAvatarUrl={batch.creator_avatar_url}
                detail="Created this batch"
                stats={stats}
                parents={[{ label: 'Batches', href: indexUrl }]}
                actions={
                    <DeleteBatchButton batch={batch} canDelete={canDelete} destroy={destroy} contents={contents} />
                }
            />
            {children}
        </>
    );
}

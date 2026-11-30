import { Grid } from '@rax-ds/ui';

import { BannerCard, CardCounts } from '@/components/banner-card';
import { EmptyState } from '@/components/empty-state';
import { Pagination } from '@/components/pagination';
import { PersonLine } from '@/components/person-line';
import { codeNumber } from '@/lib/code-number';
import type { Batch, Paginated } from '@/types/models';

type BatchListProps = {
    batches: Paginated<Batch>;
    showUrl: (batchId: number) => string;
    empty: string;
};

export function BatchList({ batches, showUrl, empty }: BatchListProps) {
    if (batches.data.length === 0) {
        return <EmptyState>{empty}</EmptyState>;
    }

    return (
        <>
            <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
                {batches.data.map(batch => (
                    <BannerCard
                        key={batch.id}
                        id={batch.id}
                        href={showUrl(batch.id)}
                        title={batch.name}
                        mark={codeNumber(batch.name)}
                    >
                        <PersonLine
                            name={batch.creator_name}
                            avatarUrl={batch.creator_avatar_url}
                            detail="Created this batch"
                        />
                        <CardCounts
                            counts={[
                                { label: 'students', value: batch.students_count },
                                { label: 'subjects', value: batch.subjects_count },
                            ]}
                        />
                    </BannerCard>
                ))}
            </Grid>
            <Pagination links={batches.links} meta={batches.meta} />
        </>
    );
}

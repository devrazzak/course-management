import { Grid } from '@rax-ds/ui';

import { BannerCard, CardCounts } from '@/components/banner-card';
import { EmptyState } from '@/components/empty-state';
import { ProgressMeters } from '@/components/reports/progress-meters';
import { codeNumber } from '@/lib/code-number';
import { plural } from '@/lib/plural';
import { show } from '@/routes/admin/reports/batches';
import type { BatchSummary } from '@/types/models';

export function BatchReportCards({ batches, semester }: { batches: BatchSummary[]; semester: string | null }) {
    if (batches.length === 0 || !semester) {
        return <EmptyState>No subjects yet.</EmptyState>;
    }

    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            {batches.map(({ id, name, students, totals }) => (
                <BannerCard
                    key={id}
                    id={id}
                    href={show.url(id, { query: { semester } })}
                    title={name}
                    subtitle={`${plural(totals.subjects, 'subject')} · ${plural(students, 'student')}`}
                    mark={codeNumber(name)}
                >
                    <ProgressMeters {...totals} />
                    <CardCounts
                        counts={[
                            { label: 'lectures', value: totals.lectures },
                            { label: 'assignments', value: totals.assignments },
                        ]}
                    />
                </BannerCard>
            ))}
        </Grid>
    );
}

import { Card, CardContent } from '@rax-ds/ui';

import { percent } from '@/lib/percent';
import type { ReportTotals } from '@/types/models';

export function ReportTotalCards({ totals }: { totals: ReportTotals }) {
    const share = (part: number, whole: number) => (whole > 0 ? `${percent(part, whole)}%` : '–');
    const cards = [
        { label: 'Subjects', value: totals.subjects, detail: 'in this semester' },
        { label: 'Lectures', value: totals.lectures, detail: 'uploaded' },
        { label: 'Assignments', value: totals.assignments, detail: 'created' },
        {
            label: 'Submitted',
            value: share(totals.submissions, totals.expected),
            detail: `${totals.submissions} of ${totals.expected}`,
        },
        {
            label: 'Marked',
            value: share(totals.graded, totals.submissions),
            detail: `${totals.graded} of ${totals.submissions}`,
        },
    ];

    return (
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {cards.map(card => (
                <Card key={card.label}>
                    <CardContent className="flex flex-col gap-1">
                        <dt className="text-sm text-muted-foreground">{card.label}</dt>
                        <dd className="text-2xl font-semibold tabular-nums">{card.value}</dd>
                        <dd className="text-sm text-muted-foreground">{card.detail}</dd>
                    </CardContent>
                </Card>
            ))}
        </dl>
    );
}

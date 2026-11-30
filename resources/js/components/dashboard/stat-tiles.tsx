import { Link } from '@inertiajs/react';
import { Card, CardContent, cn } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { IconTile, type TileTone } from '@/components/dashboard/icon-tile';

/** A tile without `href` only shows its number. */
type Stat = { label: string; value: number; href?: string; icon: ReactNode; tone: TileTone };

export function StatTiles({ stats }: { stats: Stat[] }) {
    return (
        <ul className={cn('grid gap-4 sm:grid-cols-2', stats.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
            {stats.map(stat => (
                <li key={stat.label}>
                    {stat.href ? (
                        <Link href={stat.href} className="block h-full rounded-xl">
                            <StatCard {...stat} />
                        </Link>
                    ) : (
                        <StatCard {...stat} />
                    )}
                </li>
            ))}
        </ul>
    );
}

function StatCard({ label, value, href, icon, tone }: Stat) {
    return (
        <Card className={cn('h-full', href && 'transition-colors hover:border-foreground')}>
            <CardContent className="flex items-center justify-between gap-3">
                <p className="flex flex-col-reverse gap-1">
                    <span className="text-3xl font-semibold tabular-nums">{value}</span>
                    <span className="text-sm text-muted-foreground">{label}</span>
                </p>
                <IconTile tone={tone}>{icon}</IconTile>
            </CardContent>
        </Card>
    );
}

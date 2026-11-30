import { Link } from '@inertiajs/react';
import { Card, CardContent } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { IconTile, type TileTone } from '@/components/dashboard/icon-tile';

type Stat = { label: string; value: number; href: string; icon: ReactNode; tone: TileTone };

export function StatTiles({ stats }: { stats: Stat[] }) {
    return (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(stat => (
                <li key={stat.label}>
                    <Link href={stat.href} className="block h-full rounded-xl">
                        <Card className="h-full transition-colors hover:border-foreground">
                            <CardContent className="flex items-center justify-between gap-3">
                                <p className="flex flex-col-reverse gap-1">
                                    <span className="text-3xl font-semibold tabular-nums">{stat.value}</span>
                                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                                </p>
                                <IconTile tone={stat.tone}>{stat.icon}</IconTile>
                            </CardContent>
                        </Card>
                    </Link>
                </li>
            ))}
        </ul>
    );
}

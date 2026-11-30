import { Link } from '@inertiajs/react';
import { Card, CardContent } from '@rax-ds/ui';

export type Stat = { label: string; value: number; href?: string };

export function StatCards({ stats }: { stats: Stat[] }) {
    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
            {stats.map(stat =>
                stat.href ? (
                    <Link key={stat.label} href={stat.href} className="rounded-xl">
                        <StatCard stat={stat} />
                    </Link>
                ) : (
                    <StatCard key={stat.label} stat={stat} />
                ),
            )}
        </div>
    );
}

function StatCard({ stat }: { stat: Stat }) {
    return (
        <Card className={stat.href ? 'h-full transition-colors hover:border-foreground' : 'h-full'}>
            <CardContent>
                <p className="text-2xl font-semibold tabular-nums">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
        </Card>
    );
}

import { Link } from '@inertiajs/react';
import { Card, CardContent, cn } from '@rax-ds/ui';

type StatTone = 'default' | 'primary' | 'secondary';
type Stat = { label: string; value: number; href?: string; tone?: StatTone };

const tones: Record<StatTone, string> = {
    default: '',
    primary: 'border-transparent bg-primary text-primary-foreground',
    secondary: 'border-transparent bg-secondary text-secondary-foreground',
};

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

function StatCard({ stat: { label, value, href, tone = 'default' } }: { stat: Stat }) {
    return (
        <Card className={cn('h-full', tones[tone], href && 'transition-colors hover:border-foreground')}>
            <CardContent>
                <p className="text-3xl font-semibold tabular-nums">{value}</p>
                <p className={cn('text-sm', tone === 'default' && 'text-muted-foreground')}>{label}</p>
            </CardContent>
        </Card>
    );
}

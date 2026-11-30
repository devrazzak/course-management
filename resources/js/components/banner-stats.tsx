import { Link } from '@inertiajs/react';
import { cn } from '@rax-ds/ui';

export type BannerStat = { label: string; value: number | string; href?: string };

/** The row of numbers at the bottom of a banner. */
export function BannerStats({ stats, className }: { stats: BannerStat[]; className?: string }) {
    return (
        <dl className={cn('relative flex flex-wrap border-t border-white/20', className)}>
            {stats.map(({ label, value, href }) => (
                <div
                    key={label}
                    className="relative flex min-w-28 flex-1 flex-col-reverse justify-end px-2 py-4 text-center transition-colors has-[a:hover]:bg-white/10"
                >
                    <dt className="text-sm">
                        {href ? (
                            <Link
                                href={href}
                                className="underline-offset-4 after:absolute after:inset-0 hover:underline"
                            >
                                {label}
                            </Link>
                        ) : (
                            label
                        )}
                    </dt>
                    <dd
                        className={cn(
                            'font-semibold tabular-nums',
                            typeof value === 'number' ? 'text-2xl' : 'py-1 text-base',
                        )}
                    >
                        {value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

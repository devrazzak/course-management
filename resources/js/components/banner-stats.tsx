import { Link } from '@inertiajs/react';
import { cn } from '@rax-ds/ui';

export type BannerStat = { label: string; value: number; href?: string };

/** The row of numbers at the bottom of a banner. */
export function BannerStats({ stats, className }: { stats: BannerStat[]; className?: string }) {
    return (
        <dl
            className={cn(
                'relative grid grid-cols-2 border-t border-white/20 lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]',
                className,
            )}
        >
            {stats.map(({ label, value, href }) => (
                <div
                    key={label}
                    className="relative flex flex-col-reverse px-6 py-4 transition-colors has-[a:hover]:bg-white/10"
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
                    <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
                </div>
            ))}
        </dl>
    );
}

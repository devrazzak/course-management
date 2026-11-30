import { Link } from '@inertiajs/react';
import { Card, CardContent, cn } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { bannerClass } from '@/lib/banner';

type BannerCardProps = {
    id: number;
    href?: string;
    title: string;
    subtitle?: string;
    /** Large faint text in the corner of the banner. */
    mark: string;
    children: ReactNode;
};

export function BannerCard({ id, href, title, subtitle, mark, children }: BannerCardProps) {
    const card = (
        <Card className={cn('h-full gap-4 pt-0', href && 'transition-colors hover:border-foreground')}>
            <div className={cn('relative flex h-28 flex-col gap-1 overflow-hidden p-4 text-white', bannerClass(id))}>
                <span
                    aria-hidden="true"
                    className="absolute right-3 -bottom-5 text-7xl font-semibold text-white/15 tabular-nums"
                >
                    {mark}
                </span>
                <h3 className="relative line-clamp-2 text-lg leading-6 font-semibold">{title}</h3>
                {subtitle && <p className="relative truncate text-sm">{subtitle}</p>}
            </div>
            <CardContent className="flex flex-1 flex-col gap-4">{children}</CardContent>
        </Card>
    );

    return href ? (
        <Link href={href} className="rounded-xl">
            {card}
        </Link>
    ) : (
        card
    );
}

export function CardCounts({ counts }: { counts: { label: string; value: number | undefined }[] }) {
    return (
        <dl className="mt-auto flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 text-sm">
            {counts.map(count => (
                <div key={count.label} className="flex flex-row-reverse items-baseline gap-1">
                    <dt className="text-muted-foreground">{count.label}</dt>
                    <dd className="font-semibold tabular-nums">{count.value}</dd>
                </div>
            ))}
        </dl>
    );
}

import { Head } from '@inertiajs/react';
import { cn } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { BannerStats, type BannerStat } from '@/components/banner-stats';
import { PageBreadcrumb, type ParentPage } from '@/components/page-breadcrumb';
import { PersonAvatar } from '@/components/person-avatar';
import { bannerClass } from '@/lib/banner';
import { codeNumber } from '@/lib/code-number';

type BannerHeaderProps = {
    /** Gives the same color as the card of this record. */
    id: number;
    code: string;
    title: string;
    /** Last part of the breadcrumb; the code when left out. */
    current?: string;
    person: string;
    personAvatarUrl: string | null;
    detail: string;
    parents: ParentPage[];
    stats: BannerStat[];
    actions?: ReactNode;
};

export function BannerHeader({
    id,
    code,
    title,
    current = code,
    person,
    personAvatarUrl,
    detail,
    parents,
    stats,
    actions,
}: BannerHeaderProps) {
    return (
        <div className="flex flex-col gap-3">
            <Head title={code === title ? title : `${code}: ${title}`} />
            <PageBreadcrumb parents={parents} current={current} />

            <section className={cn('relative overflow-hidden rounded-xl text-white', bannerClass(id))}>
                <span
                    aria-hidden="true"
                    className="absolute -top-3 right-4 text-7xl leading-none font-semibold text-white/10 tabular-nums sm:-top-6 sm:text-[9rem]"
                >
                    {codeNumber(code)}
                </span>
                <div className="relative flex flex-wrap items-end justify-between gap-4 p-6">
                    <div className="flex min-w-0 flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            {code !== title && <p className="text-sm">{code}</p>}
                            <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <PersonAvatar name={person} src={personAvatarUrl} onBanner />
                            <p>
                                <span className="block font-medium">{person}</span>
                                {detail}
                            </p>
                        </div>
                    </div>
                    {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
                </div>
                <BannerStats stats={stats} />
            </section>
        </div>
    );
}

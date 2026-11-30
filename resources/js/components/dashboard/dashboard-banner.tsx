import { Head } from '@inertiajs/react';

import { BannerStats, type BannerStat } from '@/components/banner-stats';
import { today } from '@/lib/date';

type DashboardBannerProps = {
    /** What needs attention now. */
    headline: string;
    stats: BannerStat[];
};

export function DashboardBanner({ headline, stats }: DashboardBannerProps) {
    const { day, label } = today();

    return (
        <section className="relative overflow-hidden rounded-xl bg-primary text-primary-foreground">
            <Head title="Dashboard" />
            <span
                aria-hidden="true"
                className="absolute -top-3 right-4 text-7xl leading-none font-semibold text-white/10 tabular-nums sm:-top-6 sm:text-[9rem]"
            >
                {day}
            </span>
            <div className="relative flex flex-col gap-1 p-6">
                <p className="text-sm">Today, {label}</p>
                <h1 className="max-w-2xl text-2xl font-semibold sm:text-3xl">{headline}</h1>
            </div>
            <BannerStats stats={stats} className="bg-primary-hover" />
        </section>
    );
}

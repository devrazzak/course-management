import { Head, usePage } from '@inertiajs/react';
import { Avatar, AvatarFallback, AvatarImage, Card, cn } from '@rax-ds/ui';

import { initials } from '@/lib/initials';

type ProfileBannerProps = {
    name: string;
    /** Under the name; a student may have no email. */
    detail: string | null;
    /** Large faint text in the corner of the cover. */
    mark: string;
    /** The first box is blue, the second red. */
    info: { label: string; value: string }[];
};

const boxColors = [
    'bg-info-subtle text-info-subtle-foreground',
    'bg-destructive-subtle text-destructive-subtle-foreground',
];

export function ProfileBanner({ name, detail, mark, info }: ProfileBannerProps) {
    // The banner is always about the signed in user
    const avatarUrl = usePage().props.auth.user?.avatar_url;

    return (
        <Card className="gap-0 py-0">
            <Head title="Dashboard" />
            <div className="relative h-24 overflow-hidden bg-secondary text-secondary-foreground">
                <span
                    aria-hidden="true"
                    className="absolute -top-1 right-5 text-8xl leading-none font-semibold text-white/10 tabular-nums sm:-top-4 sm:text-[9rem]"
                >
                    {mark}
                </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-4 px-6 pb-6">
                <Avatar aria-hidden="true" className="-mt-11 size-26 border-4 border-card after:hidden">
                    {avatarUrl && <AvatarImage src={avatarUrl} alt="" className="object-cover" />}
                    <AvatarFallback className="bg-primary text-4xl font-semibold text-primary-foreground">
                        {initials(name)}
                    </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1 basis-48 sm:pt-4">
                    <h1 className="text-2xl font-semibold sm:text-3xl">{name}</h1>
                    {detail && <p className="break-words text-muted-foreground">{detail}</p>}
                </div>
                <dl className="flex gap-3 sm:pt-4">
                    {info.map((item, index) => (
                        <InfoBox key={item.label} {...item} className={boxColors[index]} />
                    ))}
                </dl>
            </div>
        </Card>
    );
}

function InfoBox({ label, value, className }: { label: string; value: string; className: string }) {
    return (
        <div className={cn('rounded-lg px-5 py-2', className)}>
            <dt className="text-sm">{label}</dt>
            <dd className="text-lg font-semibold tabular-nums">{value}</dd>
        </div>
    );
}

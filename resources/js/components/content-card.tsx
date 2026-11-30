import { Link } from '@inertiajs/react';
import { Card, cn } from '@rax-ds/ui';
import type { ReactNode } from 'react';

export type ContentTone = 'primary' | 'info' | 'secondary' | 'muted';

const iconTones: Record<ContentTone, string> = {
    primary: 'bg-primary text-primary-foreground',
    info: 'bg-info-subtle text-info-subtle-foreground',
    secondary: 'bg-secondary text-secondary-foreground',
    muted: 'bg-muted text-muted-foreground',
};

type ContentCardProps = {
    href?: string;
    tone: ContentTone;
    icon: ReactNode;
    title: string;
    /** A new line in the text starts a new line on the card. */
    detail: string;
    description?: string | null;
    /** Top right corner. */
    menu?: ReactNode;
    /** Bottom row. */
    footer: ReactNode;
};

export function ContentCard({ href, tone, icon, title, detail, description, menu, footer }: ContentCardProps) {
    const card = (
        <Card className={cn('h-full gap-3 p-4', href && 'transition-colors hover:border-foreground')}>
            <div className="flex items-start gap-3">
                <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-full', iconTones[tone])}>
                    {icon}
                </span>
                <div className="min-w-0 flex-1 text-sm">
                    <h3 className="line-clamp-2 text-base font-semibold">{title}</h3>
                    <p className="whitespace-pre-line text-muted-foreground">{detail}</p>
                </div>
                {menu}
            </div>
            {description && <p className="line-clamp-3 text-sm whitespace-pre-line">{description}</p>}
            <div className="mt-auto">{footer}</div>
        </Card>
    );

    return href ? (
        <Link href={href} className="block h-full rounded-xl">
            {card}
        </Link>
    ) : (
        card
    );
}

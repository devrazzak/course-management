import { cn } from '@rax-ds/ui';

import type { ContentTone } from '@/components/content-card';

const tones: Record<ContentTone, string> = {
    primary: 'bg-destructive-subtle text-destructive-subtle-foreground',
    info: 'bg-info-subtle text-info-subtle-foreground',
    secondary: 'bg-muted text-foreground',
    muted: 'bg-muted text-muted-foreground',
};

/** The tinted line at the bottom of a card: the status and what it means. */
export function StatusRow({ tone, status, value }: { tone: ContentTone; status: string; value: string }) {
    return (
        <p className={cn('flex flex-wrap justify-between gap-x-3 rounded-md px-3 py-2 text-sm', tones[tone])}>
            <span>{status}</span>
            <span className="font-semibold">{value}</span>
        </p>
    );
}

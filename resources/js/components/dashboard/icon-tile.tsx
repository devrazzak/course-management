import { cn } from '@rax-ds/ui';
import type { ReactNode } from 'react';

const tones = {
    info: 'bg-info-subtle text-info-subtle-foreground',
    destructive: 'bg-destructive-subtle text-destructive-subtle-foreground',
};

export type TileTone = keyof typeof tones;

export function IconTile({ tone, children }: { tone: TileTone; children: ReactNode }) {
    return (
        <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', tones[tone])}>
            {children}
        </span>
    );
}

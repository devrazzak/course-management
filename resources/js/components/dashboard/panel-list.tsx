import type { ReactNode } from 'react';

import { IconTile, type TileTone } from '@/components/dashboard/icon-tile';

type PanelRow = { id: number; title: string; detail: string | null; note: string };

type PanelListProps = {
    rows: PanelRow[];
    icon: ReactNode;
    tone: TileTone;
    empty: string;
};

export function PanelList({ rows, icon, tone, empty }: PanelListProps) {
    if (rows.length === 0) {
        return <p className="py-6 text-center text-sm text-muted-foreground">{empty}</p>;
    }

    return (
        <ul className="divide-y divide-border border-t border-border">
            {rows.map(row => (
                <li key={row.id} className="flex items-center gap-3 py-3 last:pb-0">
                    <IconTile tone={tone}>{icon}</IconTile>
                    <div className="min-w-0 flex-1 text-sm">
                        <p className="truncate font-semibold">{row.title}</p>
                        <p className="truncate text-muted-foreground">{row.detail}</p>
                    </div>
                    <p className="shrink-0 text-sm text-muted-foreground">{row.note}</p>
                </li>
            ))}
        </ul>
    );
}

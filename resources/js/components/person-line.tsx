import type { ReactNode } from 'react';

import { PersonAvatar } from '@/components/person-avatar';

type PersonLineProps = { name: string; avatarUrl: string | null; detail: ReactNode };

export function PersonLine({ name, avatarUrl, detail }: PersonLineProps) {
    return (
        <div className="flex min-w-0 items-center gap-3">
            <PersonAvatar name={name} src={avatarUrl} />
            <div className="min-w-0 text-sm">
                <p className="truncate font-medium">{name}</p>
                <p className="truncate text-muted-foreground">{detail}</p>
            </div>
        </div>
    );
}

import { cn } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { EmptyState } from '@/components/empty-state';

type CardListProps<T> = {
    items: T[];
    /** Shown instead of the cards when there are no items. */
    empty?: string;
    /** Cards per row on a wide screen. */
    columns?: 2 | 3;
    children: (item: T) => ReactNode;
};

export function CardList<T extends { id: number }>({ items, empty, columns = 3, children }: CardListProps<T>) {
    if (items.length === 0 && empty) {
        return <EmptyState>{empty}</EmptyState>;
    }

    return (
        <ul className={cn('grid gap-4 sm:grid-cols-2', columns === 3 && 'lg:grid-cols-3')}>
            {items.map(item => (
                <li key={item.id} className="min-w-0">
                    {children(item)}
                </li>
            ))}
        </ul>
    );
}

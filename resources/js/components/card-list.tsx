import type { ReactNode } from 'react';

import { EmptyState } from '@/components/empty-state';

type CardListProps<T> = {
    items: T[];
    /** Shown instead of the cards when there are no items. */
    empty: string;
    children: (item: T) => ReactNode;
};

export function CardList<T extends { id: number }>({ items, empty, children }: CardListProps<T>) {
    if (items.length === 0) {
        return <EmptyState>{empty}</EmptyState>;
    }

    return (
        <ul className="grid gap-4 md:grid-cols-2">
            {items.map(item => (
                <li key={item.id} className="min-w-0">
                    {children(item)}
                </li>
            ))}
        </ul>
    );
}

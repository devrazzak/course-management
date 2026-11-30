import { Link } from '@inertiajs/react';
import { Button, Text } from '@rax-ds/ui';

import type { Paginated } from '@/types/models';

type PaginationProps = Pick<Paginated<unknown>, 'links' | 'meta'>;

export function Pagination({ links, meta }: PaginationProps) {
    if (meta.last_page === 1) {
        return null;
    }

    return (
        <nav aria-label="Pagination" className="flex items-center justify-between gap-4">
            <Text size="sm" color="muted">
                Page {meta.current_page} of {meta.last_page} ({meta.total} in total)
            </Text>
            <div className="flex gap-2">
                <PageLink label="Previous" url={links.prev} />
                <PageLink label="Next" url={links.next} />
            </div>
        </nav>
    );
}

function PageLink({ label, url }: { label: string; url: string | null }) {
    if (!url) {
        return (
            <Button variant="surface" size="xs" disabled>
                {label}
            </Button>
        );
    }

    return (
        <Button asChild variant="surface" size="xs">
            <Link href={url} preserveScroll preserveState>
                {label}
            </Link>
        </Button>
    );
}

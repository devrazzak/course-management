import { Heading } from '@rax-ds/ui';
import type { ReactNode } from 'react';

export function SectionHeader({ title, action }: { title: string; action?: ReactNode }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3">
            <Heading as="h2" size="lg">
                {title}
            </Heading>
            {action}
        </div>
    );
}

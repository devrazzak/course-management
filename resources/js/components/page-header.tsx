import { Head } from '@inertiajs/react';
import { Heading, Text } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { PageBreadcrumb, type ParentPage } from '@/components/page-breadcrumb';

type PageHeaderProps = {
    title: string;
    description?: ReactNode;
    /** The current page is added from the title. */
    parents?: ParentPage[];
    /** Buttons on the right side. */
    actions?: ReactNode;
};

export function PageHeader({ title, description, parents = [], actions }: PageHeaderProps) {
    return (
        <div className="flex flex-col gap-3">
            <Head title={title} />

            {parents.length > 0 && <PageBreadcrumb parents={parents} current={title} />}

            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                    <Heading as="h1" size="2xl">
                        {title}
                    </Heading>
                    {description && (
                        <Text size="sm" color="muted">
                            {description}
                        </Text>
                    )}
                </div>
                {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
            </div>
        </div>
    );
}

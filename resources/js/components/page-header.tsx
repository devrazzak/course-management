import { Head, Link } from '@inertiajs/react';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
    Heading,
    Text,
} from '@rax-ds/ui';
import { Fragment, type ReactNode } from 'react';

type PageHeaderProps = {
    title: string;
    description?: ReactNode;
    /** Parent pages, from the top down. The current page is added from the title. */
    parents?: { label: string; href: string }[];
    /** Buttons on the right side. */
    actions?: ReactNode;
};

export function PageHeader({ title, description, parents = [], actions }: PageHeaderProps) {
    return (
        <div className="flex flex-col gap-3">
            <Head title={title} />

            {parents.length > 0 && (
                <Breadcrumb size="sm">
                    <BreadcrumbList>
                        {parents.map(parent => (
                            <Fragment key={parent.href}>
                                <BreadcrumbItem>
                                    <BreadcrumbLink asChild>
                                        <Link href={parent.href}>{parent.label}</Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator />
                            </Fragment>
                        ))}
                        <BreadcrumbItem>
                            <BreadcrumbPage>{title}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            )}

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

import { Head, Link } from '@inertiajs/react';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
    cn,
    Heading,
    Text,
} from '@rax-ds/ui';
import { Fragment, type ReactNode } from 'react';

import { bannerClass } from '@/lib/banner';

type PageHeaderProps = {
    title: string;
    description?: ReactNode;
    /** Parent pages, from the top down. The current page is added from the title. */
    parents?: { label: string; href: string }[];
    /** Shows the title on the banner color of this record. */
    bannerId?: number;
    /** Buttons on the right side. */
    actions?: ReactNode;
};

export function PageHeader({ title, description, parents = [], bannerId, actions }: PageHeaderProps) {
    const hasBanner = bannerId !== undefined;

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

            <div
                className={cn(
                    'flex flex-wrap items-start justify-between gap-4',
                    hasBanner && ['min-h-36 items-end rounded-xl p-6 text-white', bannerClass(bannerId)],
                )}
            >
                <div className="flex min-w-0 flex-col gap-1">
                    <Heading as="h1" size="2xl" color={hasBanner ? 'white' : 'foreground'}>
                        {title}
                    </Heading>
                    {description && (
                        <Text size="sm" color={hasBanner ? 'white' : 'muted'}>
                            {description}
                        </Text>
                    )}
                </div>
                {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
            </div>
        </div>
    );
}

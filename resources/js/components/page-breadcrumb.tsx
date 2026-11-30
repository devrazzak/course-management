import { Link } from '@inertiajs/react';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@rax-ds/ui';
import { Fragment } from 'react';

export type ParentPage = { label: string; href: string };

type PageBreadcrumbProps = {
    /** Parent pages, from the top down. */
    parents: ParentPage[];
    current: string;
};

export function PageBreadcrumb({ parents, current }: PageBreadcrumbProps) {
    return (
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
                    <BreadcrumbPage>{current}</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
    );
}

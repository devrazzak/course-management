import { Link } from '@inertiajs/react';
import { Card, CardContent, Heading } from '@rax-ds/ui';
import type { ReactNode } from 'react';

type DashboardPanelProps = {
    title: string;
    link: { label: string; href: string };
    children: ReactNode;
};

export function DashboardPanel({ title, link, children }: DashboardPanelProps) {
    return (
        <Card className="h-full">
            <CardContent className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Heading as="h2" size="lg">
                        {title}
                    </Heading>
                    <Link href={link.href} className="text-sm font-semibold text-primary hover:underline">
                        {link.label}
                    </Link>
                </div>
                {children}
            </CardContent>
        </Card>
    );
}

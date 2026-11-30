import { Link } from '@inertiajs/react';
import { Card, CardContent } from '@rax-ds/ui';
import type { ReactNode } from 'react';

type AssignmentCardProps = {
    href: string;
    tile: ReactNode;
    title: string;
    detail: string;
    /** Badges or counts under the title. */
    children?: ReactNode;
};

export function AssignmentCard({ href, tile, title, detail, children }: AssignmentCardProps) {
    return (
        <Link href={href} className="block h-full rounded-xl">
            <Card className="h-full transition-colors hover:border-foreground">
                <CardContent className="flex gap-4">
                    {tile}
                    <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
                        <h3 className="text-base font-semibold">{title}</h3>
                        <p className="text-muted-foreground">{detail}</p>
                        {children && <div className="flex flex-wrap items-center gap-3 pt-1">{children}</div>}
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}

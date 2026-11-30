import { Link, usePage } from '@inertiajs/react';
import { cn } from '@rax-ds/ui';

import { navigation } from '@/layouts/navigation';
import type { UserRole } from '@/types/models';

type SidebarNavProps = { role: UserRole; onNavigate?: () => void };

export function SidebarNav({ role, onNavigate }: SidebarNavProps) {
    const { url } = usePage();

    return (
        <nav aria-label="Main" className="flex flex-col gap-1">
            {navigation[role].map(item => {
                const isCurrent = url.startsWith(item.href);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={cn(
                            'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                            isCurrent && 'bg-muted text-foreground',
                        )}
                    >
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
}

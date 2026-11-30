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
                            'flex h-11 items-center gap-3 border-l-4 border-transparent px-5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white',
                            isCurrent && 'border-(--rax-color-red-500) bg-white/10 text-white',
                        )}
                    >
                        <item.icon />
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
}

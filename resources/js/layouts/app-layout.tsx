import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { AppLogo } from '@/components/app-logo';
import { FlashToast } from '@/components/flash-toast';
import { MobileNav } from '@/layouts/mobile-nav';
import { RoleLabel } from '@/layouts/role-label';
import { SidebarNav } from '@/layouts/sidebar-nav';
import { UserMenu } from '@/layouts/user-menu';
import { appName } from '@/lib/app-name';
import { home } from '@/routes';

export default function AppLayout({ children }: { children: ReactNode }) {
    const { user } = usePage().props.auth;

    // Logging out removes the user from the shared props just before the login page replaces this layout
    if (!user) {
        return null;
    }

    return (
        <div className="min-h-screen bg-muted lg:grid lg:grid-cols-[15rem_1fr]">
            <FlashToast />

            <aside className="sticky top-0 hidden h-screen flex-col gap-5 bg-(--rax-color-blue-950) lg:flex">
                <Link
                    href={home()}
                    className="flex h-16 shrink-0 items-center gap-3 border-b border-white/15 px-5 text-lg font-semibold text-white"
                >
                    <AppLogo className="size-9 text-base" />
                    {appName}
                </Link>
                <SidebarNav role={user.role} />
            </aside>

            <div className="min-w-0">
                <header className="flex h-16 items-center gap-3 border-b border-border bg-card px-4 lg:px-8">
                    <MobileNav role={user.role} />
                    <RoleLabel role={user.role} />
                    <UserMenu user={user} />
                </header>
                <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
            </div>
        </div>
    );
}

import { usePage } from '@inertiajs/react';
import { cn } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { AuthIllustration } from '@/components/auth-illustration';
import { FlashToast } from '@/components/flash-toast';
import { appName } from '@/lib/app-name';

export default function AuthLayout({ children }: { children: ReactNode }) {
    // The registration form has two columns
    const isWide = usePage().component === 'auth/register-teacher';

    return (
        <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-8 lg:p-10">
            <FlashToast />
            <div
                className={cn(
                    'grid w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-xl',
                    isWide ? 'lg:max-w-6xl lg:grid-cols-[5fr_7fr]' : 'lg:max-w-5xl lg:grid-cols-2',
                )}
            >
                <div className="relative hidden bg-info-subtle lg:block">
                    <AuthIllustration className="absolute inset-0 size-full" />
                </div>
                <div className="flex flex-col px-6 pt-10 pb-8 sm:px-10 lg:min-h-160 lg:px-14 lg:pt-14 lg:pb-12">
                    <div className="flex flex-col items-center gap-3">
                        <span
                            aria-hidden="true"
                            className="flex size-14 items-center justify-center rounded-full bg-primary text-2xl font-semibold text-primary-foreground"
                        >
                            {appName.charAt(0)}
                        </span>
                        <p className="text-3xl font-semibold text-primary">{appName}</p>
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-5 pt-8">{children}</div>
                </div>
            </div>
        </main>
    );
}

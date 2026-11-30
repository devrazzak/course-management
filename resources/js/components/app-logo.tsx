import { cn } from '@rax-ds/ui';

import { appName } from '@/lib/app-name';

/** The first letter of the app name in a circle. The size comes from the class. */
export function AppLogo({ className }: { className: string }) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                'flex shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground',
                className,
            )}
        >
            {appName.charAt(0)}
        </span>
    );
}

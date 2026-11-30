import { Avatar, AvatarFallback, cn } from '@rax-ds/ui';

import { initials } from '@/lib/initials';

export function PersonAvatar({ name, onBanner }: { name: string; onBanner?: boolean }) {
    return (
        <Avatar aria-hidden="true">
            <AvatarFallback
                className={cn(
                    'font-medium',
                    onBanner ? 'bg-card text-card-foreground' : 'bg-secondary text-secondary-foreground',
                )}
            >
                {initials(name)}
            </AvatarFallback>
        </Avatar>
    );
}

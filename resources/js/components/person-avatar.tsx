import { Avatar, AvatarFallback, AvatarImage, cn } from '@rax-ds/ui';

import { initials } from '@/lib/initials';

type PersonAvatarProps = {
    name: string;
    onBanner?: boolean;
    /** A profile picture; the initials show without one. */
    src?: string | null;
    className?: string;
};

export function PersonAvatar({ name, onBanner, src, className }: PersonAvatarProps) {
    return (
        <Avatar aria-hidden="true" className={className}>
            {src && <AvatarImage src={src} alt="" className="object-cover" />}
            <AvatarFallback
                className={cn(
                    'font-medium',
                    className && 'text-[length:inherit]',
                    onBanner ? 'bg-card text-card-foreground' : 'bg-secondary text-secondary-foreground',
                )}
            >
                {initials(name)}
            </AvatarFallback>
        </Avatar>
    );
}

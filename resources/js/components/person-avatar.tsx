import { Avatar, AvatarFallback, cn } from '@rax-ds/ui';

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

function initials(name: string) {
    const words = name.split(' ').filter(word => word && !word.endsWith('.'));

    return [words.at(0), words.length > 1 ? words.at(-1) : '']
        .map(word => word?.charAt(0))
        .join('')
        .toUpperCase();
}

import { Avatar, AvatarFallback } from '@rax-ds/ui';

export function PersonAvatar({ name }: { name: string }) {
    return (
        <Avatar aria-hidden="true">
            <AvatarFallback className="bg-secondary font-medium text-secondary-foreground">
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

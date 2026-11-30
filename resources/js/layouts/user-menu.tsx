import { Link } from '@inertiajs/react';
import {
    Button,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@rax-ds/ui';

import { ChevronDownIcon } from '@/components/icons';
import { PersonAvatar } from '@/components/person-avatar';
import { logout } from '@/routes';
import { edit } from '@/routes/profile';
import { edit as editPassword } from '@/routes/profile/password';
import type { AuthUser } from '@/types/inertia';

export function UserMenu({ user }: { user: AuthUser }) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="ml-auto max-w-72 gap-3">
                    <PersonAvatar name={user.name} src={user.avatar_url} className="size-8 text-sm" />
                    <span className="truncate">{user.name}</span>
                    <ChevronDownIcon />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" size="sm">
                <DropdownMenuLabel>
                    <span className="capitalize">{user.role}</span>
                    {user.university_id && ` · ${user.university_id}`}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href={edit()}>Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href={editPassword()}>Change password</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href={logout()} as="button" className="w-full">
                        Log out
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

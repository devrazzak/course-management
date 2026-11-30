import { Badge, type BadgeProps } from '@rax-ds/ui';

import type { UserStatus } from '@/types/models';

const variants: Record<UserStatus, BadgeProps['variant']> = {
    pending: 'secondary',
    active: 'outline',
    rejected: 'destructive',
    disabled: 'destructive',
};

export function UserStatusBadge({ status }: { status: UserStatus }) {
    return (
        <Badge size="sm" variant={variants[status]}>
            {status}
        </Badge>
    );
}

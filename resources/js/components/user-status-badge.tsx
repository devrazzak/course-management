import { Badge } from '@rax-ds/ui';

import type { UserStatus } from '@/types/models';

const colors: Record<UserStatus, string> = {
    pending: 'border-transparent bg-warning-subtle text-warning-subtle-foreground',
    active: 'border-transparent bg-info-subtle text-info-subtle-foreground',
    rejected: 'border-transparent bg-destructive-subtle text-destructive-subtle-foreground',
    disabled: 'text-muted-foreground',
};

export function UserStatusBadge({ status }: { status: UserStatus }) {
    return (
        <Badge size="sm" variant="outline" className={colors[status]}>
            {status}
        </Badge>
    );
}

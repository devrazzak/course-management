import { Badge, type BadgeProps } from '@rax-ds/ui';

import type { SubmissionStatus } from '@/types/models';

const variants: Record<SubmissionStatus, BadgeProps['variant']> = {
    pending: 'outline',
    submitted: 'secondary',
    late: 'destructive',
    graded: 'primary',
};

export function SubmissionStatusBadge({ status }: { status: SubmissionStatus }) {
    return (
        <Badge size="sm" variant={variants[status]}>
            {status}
        </Badge>
    );
}

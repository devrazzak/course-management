import { Badge, type BadgeProps } from '@rax-ds/ui';

import type { SubmissionStatus } from '@/types/models';

// A teacher sees a student without a submission as missing, the student sees it as pending
type BadgeStatus = SubmissionStatus | 'missing';

const variants: Record<BadgeStatus, BadgeProps['variant']> = {
    pending: 'outline',
    missing: 'outline',
    submitted: 'secondary',
    late: 'destructive',
    graded: 'primary',
};

export function SubmissionStatusBadge({ status }: { status: BadgeStatus }) {
    return (
        <Badge size="sm" variant={variants[status]}>
            {status}
        </Badge>
    );
}

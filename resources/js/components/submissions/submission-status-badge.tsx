import { Badge } from '@rax-ds/ui';

import type { SubmissionStatus } from '@/types/models';

// A teacher sees a student without a submission as missing, the student sees it as pending
type BadgeStatus = SubmissionStatus | 'missing';

const colors: Record<BadgeStatus, string> = {
    pending: 'border-transparent bg-warning-subtle text-warning-subtle-foreground',
    missing: 'text-muted-foreground',
    submitted: 'border-transparent bg-info-subtle text-info-subtle-foreground',
    late: 'border-transparent bg-destructive-subtle text-destructive-subtle-foreground',
    graded: 'border-transparent bg-secondary text-secondary-foreground',
};

export function SubmissionStatusBadge({ status }: { status: BadgeStatus }) {
    return (
        <Badge size="sm" variant="outline" className={colors[status]}>
            {status}
        </Badge>
    );
}

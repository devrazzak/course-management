import type { ReactNode } from 'react';

import { BannerHeader } from '@/components/banner-header';
import type { ParentPage } from '@/components/page-breadcrumb';
import { formatDateTime } from '@/lib/date';
import { examLabels } from '@/lib/exam';
import type { Assignment, Subject } from '@/types/models';

type AssignmentBannerProps = {
    subject: Subject;
    assignment: Assignment;
    parents: ParentPage[];
    actions?: ReactNode;
};

export function AssignmentBanner({ subject, assignment, parents, actions }: AssignmentBannerProps) {
    return (
        <BannerHeader
            id={subject.id}
            code={subject.code}
            title={assignment.title}
            current={assignment.title}
            person={subject.teacher_name}
            personAvatarUrl={subject.teacher_avatar_url}
            detail={`${subject.batch_name} · ${examLabels[assignment.exam]}`}
            parents={parents}
            stats={[
                {
                    label: assignment.is_closed ? 'Deadline (closed)' : 'Deadline',
                    value: formatDateTime(assignment.due_at),
                },
                { label: 'Total marks', value: assignment.total_marks },
                { label: 'Late submissions', value: assignment.allow_late ? 'Allowed' : 'Not allowed' },
            ]}
            actions={actions}
        />
    );
}

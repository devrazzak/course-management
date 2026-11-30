import { CardList } from '@/components/card-list';
import { ContentCard, type ContentTone } from '@/components/content-card';
import { TaskIcon } from '@/components/icons';
import { StatusRow } from '@/components/status-row';
import { isToSubmit } from '@/lib/assignment';
import { dueIn, formatDateTime } from '@/lib/date';
import { show } from '@/routes/student/assignments';
import type { StudentAssignment, SubmissionStatus } from '@/types/models';

const statuses: Record<SubmissionStatus, { label: string; tone: ContentTone }> = {
    pending: { label: 'Not submitted', tone: 'muted' },
    submitted: { label: 'Submitted', tone: 'info' },
    late: { label: 'Submitted late', tone: 'info' },
    graded: { label: 'Marks given', tone: 'secondary' },
};

type StudentAssignmentCardsProps = { assignments: StudentAssignment[]; empty?: string };

export function StudentAssignmentCards({ assignments, empty }: StudentAssignmentCardsProps) {
    return (
        <CardList items={assignments} empty={empty}>
            {assignment => {
                const status = statuses[assignment.status];
                const tone = isToSubmit(assignment) ? 'primary' : status.tone;

                return (
                    <ContentCard
                        href={show.url(assignment.id)}
                        tone={tone}
                        icon={<TaskIcon />}
                        title={assignment.title}
                        detail={detail(assignment)}
                        footer={<StatusRow tone={tone} status={status.label} value={result(assignment)} />}
                    />
                );
            }}
        </CardList>
    );
}

function result(assignment: StudentAssignment) {
    const { status, due_at, marks, total_marks } = assignment;

    if (isToSubmit(assignment)) {
        return dueIn(due_at);
    }

    if (status === 'pending') {
        return 'Submission closed';
    }

    return marks === null ? 'Waiting for marks' : `${marks} / ${total_marks} marks`;
}

function detail({ subject_code, due_at, total_marks }: StudentAssignment) {
    return `Deadline: ${formatDateTime(due_at)}\n${[subject_code, `Total marks: ${total_marks}`].filter(Boolean).join(' · ')}`;
}

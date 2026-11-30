import { AssignmentCard } from '@/components/assignments/assignment-card';
import { DueTile } from '@/components/assignments/due-tile';
import { CardList } from '@/components/card-list';
import { SubmissionStatusBadge } from '@/components/submissions/submission-status-badge';
import { formatDateTime } from '@/lib/date';
import { show } from '@/routes/student/assignments';
import type { StudentAssignment } from '@/types/models';

export function StudentAssignmentCards({ assignments, empty }: { assignments: StudentAssignment[]; empty: string }) {
    return (
        <CardList items={assignments} empty={empty}>
            {assignment => (
                <AssignmentCard
                    href={show.url(assignment.id)}
                    tile={<DueTile dueAt={assignment.due_at} isClosed={assignment.is_closed} />}
                    title={assignment.title}
                    detail={detail(assignment)}
                >
                    <SubmissionStatusBadge status={assignment.status} />
                    <span>
                        {assignment.marks === null
                            ? `${assignment.total_marks} marks`
                            : `${assignment.marks} / ${assignment.total_marks} marks`}
                    </span>
                </AssignmentCard>
            )}
        </CardList>
    );
}

function detail({ subject_code, due_at }: StudentAssignment) {
    const due = `Due ${formatDateTime(due_at)}`;

    return subject_code ? `${subject_code} · ${due}` : due;
}

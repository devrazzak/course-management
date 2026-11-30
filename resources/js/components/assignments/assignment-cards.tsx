import { Badge } from '@rax-ds/ui';

import { AssignmentCard } from '@/components/assignments/assignment-card';
import { DueTile } from '@/components/assignments/due-tile';
import { CardList } from '@/components/card-list';
import { formatDateTime } from '@/lib/date';
import { show } from '@/routes/teacher/assignments';
import type { Assignment } from '@/types/models';

export function AssignmentCards({ assignments, empty }: { assignments: Assignment[]; empty: string }) {
    return (
        <CardList items={assignments} empty={empty}>
            {assignment => (
                <AssignmentCard
                    href={show.url(assignment.id)}
                    tile={<DueTile dueAt={assignment.due_at} isClosed={assignment.is_closed} />}
                    title={assignment.title}
                    detail={detail(assignment)}
                >
                    {assignment.submissions_count !== undefined && (
                        <span>{assignment.submissions_count} submitted</span>
                    )}
                    {assignment.ungraded_count !== undefined && (
                        <span className="font-semibold text-primary">{assignment.ungraded_count} to grade</span>
                    )}
                    <span>{assignment.total_marks} marks</span>
                    {assignment.is_closed && (
                        <Badge size="sm" variant="outline">
                            Closed
                        </Badge>
                    )}
                </AssignmentCard>
            )}
        </CardList>
    );
}

function detail({ subject_code, due_at }: Assignment) {
    const due = `Due ${formatDateTime(due_at)}`;

    return subject_code ? `${subject_code} · ${due}` : due;
}

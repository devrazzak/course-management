import { CardList } from '@/components/card-list';
import { ContentCard } from '@/components/content-card';
import { TaskIcon } from '@/components/icons';
import { StatusRow } from '@/components/status-row';
import { formatDateTime } from '@/lib/date';
import { show } from '@/routes/teacher/assignments';
import type { Assignment } from '@/types/models';

export function AssignmentCards({ assignments, empty }: { assignments: Assignment[]; empty?: string }) {
    return (
        <CardList items={assignments} empty={empty}>
            {assignment => {
                const tone = assignment.is_closed ? 'muted' : 'primary';

                return (
                    <ContentCard
                        href={show.url(assignment.id)}
                        tone={tone}
                        icon={<TaskIcon />}
                        title={assignment.title}
                        detail={detail(assignment)}
                        footer={
                            <StatusRow
                                tone={tone}
                                status={assignment.is_closed ? 'Closed' : 'Open'}
                                value={count(assignment)}
                            />
                        }
                    />
                );
            }}
        </CardList>
    );
}

function count({ submissions_count, ungraded_count }: Assignment) {
    return ungraded_count === undefined ? `${submissions_count} submitted` : `${ungraded_count} to grade`;
}

function detail({ subject_code, due_at, total_marks }: Assignment) {
    return `Due ${formatDateTime(due_at)}\n${[subject_code, `${total_marks} marks`].filter(Boolean).join(' · ')}`;
}

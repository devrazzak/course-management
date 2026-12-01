import { CardList } from '@/components/card-list';
import { ContentCard } from '@/components/content-card';
import { TaskIcon } from '@/components/icons';
import { StatusRow } from '@/components/status-row';
import { formatDateTime } from '@/lib/date';
import { plural } from '@/lib/plural';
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
                                status={assignment.is_closed ? 'Submission closed' : 'Open for submission'}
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
    return ungraded_count
        ? `${plural(ungraded_count, 'submission')} to mark`
        : `${plural(submissions_count ?? 0, 'submission')} received`;
}

function detail({ subject_code, subject_title, batch_name, due_at, total_marks }: Assignment) {
    const deadline = `Deadline: ${formatDateTime(due_at)}`;
    const marks = `Total marks: ${total_marks}`;

    // Lists inside one subject leave the subject out
    if (!subject_title) {
        return `${deadline}\n${marks}`;
    }

    const details = [batch_name, marks].filter(Boolean).join(' · ');

    return `${subject_title} (${subject_code})\n${details}\n${deadline}`;
}

import { CardList } from '@/components/card-list';
import { ContentCard } from '@/components/content-card';
import { TaskIcon } from '@/components/icons';
import { StatusRow } from '@/components/status-row';
import { formatDateTime } from '@/lib/date';
import { show } from '@/routes/student/assignments';
import type { RecentSubmission } from '@/types/models';

export function RecentSubmissionCards({ submissions }: { submissions: RecentSubmission[] }) {
    return (
        <CardList items={submissions} empty="You have not submitted any assignment yet.">
            {submission => {
                const { marks, total_marks } = submission;
                const tone = marks === null ? 'info' : 'secondary';

                return (
                    <ContentCard
                        href={show.url(submission.assignment_id)}
                        tone={tone}
                        icon={<TaskIcon />}
                        title={submission.assignment_title}
                        detail={`${submission.subject_code}\nSubmitted ${formatDateTime(submission.submitted_at)}`}
                        footer={
                            <StatusRow
                                tone={tone}
                                status={marks === null ? status(submission) : 'Your marks'}
                                value={marks === null ? 'Waiting for marks' : `${marks} / ${total_marks}`}
                            />
                        }
                    />
                );
            }}
        </CardList>
    );
}

function status({ is_late }: RecentSubmission) {
    return is_late ? 'Submitted late' : 'Submitted';
}

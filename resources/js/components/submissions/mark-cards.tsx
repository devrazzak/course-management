import { CardList } from '@/components/card-list';
import { ContentCard } from '@/components/content-card';
import { TaskIcon } from '@/components/icons';
import { StatusRow } from '@/components/status-row';
import { formatDate } from '@/lib/date';
import { show } from '@/routes/student/assignments';
import type { GradedSubmission } from '@/types/models';

export function MarkCards({ submissions }: { submissions: GradedSubmission[] }) {
    return (
        <CardList items={submissions} empty="No marks yet.">
            {submission => (
                <ContentCard
                    href={show.url(submission.assignment_id)}
                    tone="secondary"
                    icon={<TaskIcon />}
                    title={submission.assignment_title}
                    detail={`${submission.subject_code} · Graded ${formatDate(submission.graded_at)}`}
                    footer={
                        <StatusRow
                            tone="secondary"
                            status="Graded"
                            value={`${submission.marks} / ${submission.total_marks} marks`}
                        />
                    }
                />
            )}
        </CardList>
    );
}

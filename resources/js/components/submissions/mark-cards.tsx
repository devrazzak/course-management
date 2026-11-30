import { AssignmentCard } from '@/components/assignments/assignment-card';
import { CardList } from '@/components/card-list';
import { Tile } from '@/components/tile';
import { formatDate } from '@/lib/date';
import { show } from '@/routes/student/assignments';
import type { GradedSubmission } from '@/types/models';

export function MarkCards({ submissions }: { submissions: GradedSubmission[] }) {
    return (
        <CardList items={submissions} empty="No marks yet.">
            {submission => (
                <AssignmentCard
                    href={show.url(submission.assignment_id)}
                    tile={<Tile value={submission.marks} label={`of ${submission.total_marks}`} tone="secondary" />}
                    title={submission.assignment_title}
                    detail={`${submission.subject_code} · Graded ${formatDate(submission.graded_at)}`}
                />
            )}
        </CardList>
    );
}

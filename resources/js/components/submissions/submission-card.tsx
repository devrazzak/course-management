import { Button, Card, CardContent, CardFooter } from '@rax-ds/ui';

import { PdfViewDialog } from '@/components/pdf-view-dialog';
import { PersonLine } from '@/components/person-line';
import { GradeDialog } from '@/components/submissions/grade-dialog';
import { SubmissionStatusBadge } from '@/components/submissions/submission-status-badge';
import { formatDateTime } from '@/lib/date';
import { download, view } from '@/routes/teacher/submissions';
import type { RosterEntry } from '@/types/models';

type SubmissionCardProps = { entry: RosterEntry; totalMarks: number };

export function SubmissionCard({ entry, totalMarks }: SubmissionCardProps) {
    const { name, avatar_url, university_id, submission } = entry;

    return (
        <Card className="h-full gap-4">
            <CardContent className="flex items-start justify-between gap-3">
                <PersonLine name={name} avatarUrl={avatar_url} detail={university_id} />
                <SubmissionStatusBadge status={submission?.status ?? 'missing'} />
            </CardContent>
            <CardContent className="mt-auto flex items-baseline justify-between gap-3 text-sm">
                <span className="text-muted-foreground">
                    {submission
                        ? `${formatDateTime(submission.submitted_at)}${submission.is_late ? ' (late)' : ''}`
                        : 'Nothing submitted'}
                </span>
                <span className="font-semibold tabular-nums">
                    {submission?.marks ?? '–'} / {totalMarks}
                </span>
            </CardContent>
            {submission && (
                <CardFooter className="justify-end gap-2">
                    {submission.is_pdf && <PdfViewDialog title={`Work of ${name}`} url={view.url(submission.id)} />}
                    <Button asChild variant="surface" size="xs">
                        <a href={download.url(submission.id)}>Download</a>
                    </Button>
                    <GradeDialog studentName={name} submission={submission} totalMarks={totalMarks} />
                </CardFooter>
            )}
        </Card>
    );
}

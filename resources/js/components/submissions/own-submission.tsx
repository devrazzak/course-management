import { Button } from '@rax-ds/ui';

import { formatDateTime } from '@/lib/date';
import { download } from '@/routes/student/submissions';
import type { Submission } from '@/types/models';

type OwnSubmissionProps = { submission: Submission; totalMarks: number };

export function OwnSubmission({ submission, totalMarks }: OwnSubmissionProps) {
    return (
        <div className="flex flex-col gap-4">
            <dl className="grid gap-4 text-sm sm:grid-cols-3">
                <div>
                    <dt className="text-muted-foreground">Submitted</dt>
                    <dd className="font-medium">
                        {formatDateTime(submission.submitted_at)}
                        {submission.is_late && ' (late)'}
                    </dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Marks</dt>
                    <dd className="font-medium">
                        {submission.marks === null ? 'Not graded yet' : `${submission.marks} / ${totalMarks}`}
                    </dd>
                </div>
            </dl>
            {submission.feedback && (
                <div className="text-sm">
                    <p className="text-muted-foreground">Feedback</p>
                    <p className="whitespace-pre-line">{submission.feedback}</p>
                </div>
            )}
            <Button asChild variant="surface" size="xs" className="self-start">
                <a href={download.url(submission.id)}>Download your file</a>
            </Button>
        </div>
    );
}

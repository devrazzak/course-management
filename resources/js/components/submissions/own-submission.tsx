import { FileRow } from '@/components/file-row';
import { formatDateTime } from '@/lib/date';
import { download, view } from '@/routes/student/submissions';
import type { Submission } from '@/types/models';

type OwnSubmissionProps = { submission: Submission; totalMarks: number };

export function OwnSubmission({ submission, totalMarks }: OwnSubmissionProps) {
    const { marks, feedback, is_late, submitted_at } = submission;

    return (
        <div className="flex flex-col gap-4">
            <FileRow
                name="Your file"
                detail={`${formatDateTime(submitted_at)}${is_late ? ' (late)' : ''}`}
                href={download.url(submission.id)}
                viewUrl={submission.is_pdf ? view.url(submission.id) : undefined}
            />
            {marks === null ? (
                <p className="rounded-lg bg-info-subtle p-3 text-sm text-info-subtle-foreground">Waiting for marks</p>
            ) : (
                <div className="flex flex-col gap-2 rounded-lg bg-secondary p-4 text-sm text-secondary-foreground">
                    <p>
                        <span className="text-3xl font-semibold tabular-nums">{marks}</span> / {totalMarks} marks
                    </p>
                    {feedback && <p className="whitespace-pre-line">{feedback}</p>}
                </div>
            )}
        </div>
    );
}

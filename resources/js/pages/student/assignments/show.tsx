import { Alert, AlertTitle, Card, CardAction, CardContent, CardHeader, CardTitle } from '@rax-ds/ui';

import { AssignmentBanner } from '@/components/assignments/assignment-banner';
import { AssignmentInstructions } from '@/components/assignments/assignment-instructions';
import { OwnSubmission } from '@/components/submissions/own-submission';
import { SubmissionStatusBadge } from '@/components/submissions/submission-status-badge';
import { SubmitForm } from '@/components/submissions/submit-form';
import { attachment } from '@/routes/student/assignments';
import { view as viewAttachment } from '@/routes/student/assignments/attachment';
import { index, show as showSubject } from '@/routes/student/subjects';
import type { Assignment, Subject, Submission, UploadLimits } from '@/types/models';

type AssignmentsShowProps = {
    subject: Subject;
    assignment: Assignment;
    submission: Submission | null;
    blockReason: string | null;
    limits: UploadLimits;
};

export default function AssignmentsShow({
    subject,
    assignment,
    submission,
    blockReason,
    limits,
}: AssignmentsShowProps) {
    return (
        <>
            <AssignmentBanner
                subject={subject}
                assignment={assignment}
                parents={[
                    { label: 'Subjects', href: index.url() },
                    { label: subject.code, href: showSubject.url(subject.id, { query: { tab: 'assignments' } }) },
                ]}
            />
            <div className="grid items-start gap-6 lg:grid-cols-2">
                <AssignmentInstructions
                    assignment={assignment}
                    attachmentUrl={attachment.url(assignment.id)}
                    attachmentViewUrl={viewAttachment.url(assignment.id)}
                />
                <Card padding="lg" className="gap-4">
                    <CardHeader>
                        <CardTitle>Your work</CardTitle>
                        <CardAction>
                            <SubmissionStatusBadge status={submission?.status ?? 'pending'} />
                        </CardAction>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-6">
                        {submission && <OwnSubmission submission={submission} totalMarks={assignment.total_marks} />}
                        {blockReason ? (
                            <Alert variant="warning-subtle">
                                <AlertTitle>{blockReason}</AlertTitle>
                            </Alert>
                        ) : (
                            <SubmitForm
                                key={submission?.submitted_at}
                                assignmentId={assignment.id}
                                limits={limits}
                                isReplacing={submission !== null}
                            />
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

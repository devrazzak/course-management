import { Alert, AlertTitle, Card, CardAction, CardContent, CardHeader, CardTitle } from '@rax-ds/ui';

import { AssignmentDetails } from '@/components/assignments/assignment-details';
import { PageHeader } from '@/components/page-header';
import { OwnSubmission } from '@/components/submissions/own-submission';
import { SubmissionStatusBadge } from '@/components/submissions/submission-status-badge';
import { SubmitForm } from '@/components/submissions/submit-form';
import { attachment } from '@/routes/student/assignments';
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
            <PageHeader
                title={assignment.title}
                description={`${subject.code} · ${subject.teacher_name}`}
                parents={[
                    { label: 'Subjects', href: index.url() },
                    { label: subject.code, href: showSubject.url(subject.id, { query: { tab: 'assignments' } }) },
                ]}
            />
            <AssignmentDetails assignment={assignment} attachmentUrl={attachment.url(assignment.id)} />

            <Card padding="lg">
                <CardHeader>
                    <CardTitle>Your submission</CardTitle>
                    <CardAction>
                        <SubmissionStatusBadge status={submission?.status ?? 'pending'} />
                    </CardAction>
                </CardHeader>
                <CardContent className="flex flex-col gap-6 pt-5">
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
        </>
    );
}

import { Button } from '@rax-ds/ui';

import { AssignmentDetails } from '@/components/assignments/assignment-details';
import { EditAssignmentForm } from '@/components/assignments/assignment-form';
import { DeleteAssignmentButton } from '@/components/assignments/delete-assignment-button';
import { ExtendDeadlineDialog } from '@/components/assignments/extend-deadline-dialog';
import { FormDialog } from '@/components/form/form-dialog';
import { PageHeader } from '@/components/page-header';
import { SubmissionRoster } from '@/components/submissions/submission-roster';
import { attachment } from '@/routes/teacher/assignments';
import { index, show as showSubject } from '@/routes/teacher/subjects';
import type { Assignment, RosterEntry, Subject, UploadLimits } from '@/types/models';

type AssignmentsShowProps = {
    subject: Subject;
    assignment: Assignment;
    roster: RosterEntry[];
    canDelete: boolean;
    limits: UploadLimits;
};

export default function AssignmentsShow({ subject, assignment, roster, canDelete, limits }: AssignmentsShowProps) {
    return (
        <>
            <PageHeader
                title={assignment.title}
                description={`${subject.code} · ${subject.batch_name}`}
                parents={[
                    { label: 'Subjects', href: index.url() },
                    { label: subject.code, href: showSubject.url(subject.id, { query: { tab: 'assignments' } }) },
                ]}
                actions={
                    <>
                        {canDelete && <DeleteAssignmentButton assignment={assignment} />}
                        <FormDialog
                            title="Edit assignment"
                            description="Use Extend deadline to change the deadline."
                            trigger={
                                <Button variant="surface" size="sm">
                                    Edit
                                </Button>
                            }
                        >
                            <EditAssignmentForm assignment={assignment} limits={limits} />
                        </FormDialog>
                        <ExtendDeadlineDialog key={assignment.due_at} assignment={assignment} />
                    </>
                }
            />
            <AssignmentDetails assignment={assignment} attachmentUrl={attachment.url(assignment.id)} />
            <SubmissionRoster roster={roster} totalMarks={assignment.total_marks} />
        </>
    );
}

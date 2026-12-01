import { Button } from '@rax-ds/ui';

import { useSubjectParents } from '@/hooks/use-subject-parents';

import { AssignmentBanner } from '@/components/assignments/assignment-banner';
import { EditAssignmentForm } from '@/components/assignments/assignment-form';
import { AssignmentInstructions } from '@/components/assignments/assignment-instructions';
import { DeleteAssignmentButton } from '@/components/assignments/delete-assignment-button';
import { ExtendDeadlineDialog } from '@/components/assignments/extend-deadline-dialog';
import { RemoveAttachmentButton } from '@/components/assignments/remove-attachment-button';
import { FormDialog } from '@/components/form/form-dialog';
import { SubmissionRoster } from '@/components/submissions/submission-roster';
import { attachment } from '@/routes/teacher/assignments';
import { view as viewAttachment } from '@/routes/teacher/assignments/attachment';
import { show as showSubject } from '@/routes/teacher/subjects';
import type { Assignment, Option, RosterEntry, Subject, UploadLimits } from '@/types/models';

type AssignmentsShowProps = {
    subject: Subject;
    assignment: Assignment;
    roster: RosterEntry[];
    canDelete: boolean;
    exams: Option[];
    limits: UploadLimits;
};

export default function AssignmentsShow({
    subject,
    assignment,
    roster,
    canDelete,
    exams,
    limits,
}: AssignmentsShowProps) {
    const subjectParents = useSubjectParents(subject);

    return (
        <>
            <AssignmentBanner
                subject={subject}
                assignment={assignment}
                parents={[
                    ...subjectParents,
                    { label: subject.code, href: showSubject.url(subject.id, { query: { tab: 'assignments' } }) },
                ]}
                actions={
                    <>
                        <FormDialog
                            title="Edit assignment"
                            wide
                            description="Use Extend deadline to change the deadline."
                            trigger={
                                <Button variant="surface" size="sm">
                                    Edit
                                </Button>
                            }
                        >
                            <EditAssignmentForm assignment={assignment} exams={exams} limits={limits} />
                        </FormDialog>
                        <ExtendDeadlineDialog key={assignment.due_at} assignment={assignment} />
                        <DeleteAssignmentButton
                            assignment={assignment}
                            canDelete={canDelete}
                            submissions={roster.filter(({ submission }) => submission).length}
                        />
                    </>
                }
            />
            <AssignmentInstructions
                assignment={assignment}
                attachmentUrl={attachment.url(assignment.id)}
                attachmentViewUrl={viewAttachment.url(assignment.id)}
                fileAction={<RemoveAttachmentButton assignmentId={assignment.id} />}
            />
            <SubmissionRoster roster={roster} totalMarks={assignment.total_marks} />
        </>
    );
}

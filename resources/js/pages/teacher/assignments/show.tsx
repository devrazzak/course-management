import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { AssignmentDetails } from '@/components/assignments/assignment-details';
import { DeleteAssignmentButton } from '@/components/assignments/delete-assignment-button';
import { ExtendDeadlineDialog } from '@/components/assignments/extend-deadline-dialog';
import { PageHeader } from '@/components/page-header';
import { SubmissionRoster } from '@/components/submissions/submission-roster';
import { attachment, edit } from '@/routes/teacher/assignments';
import { index, show as showSubject } from '@/routes/teacher/subjects';
import type { Assignment, RosterEntry, Subject } from '@/types/models';

type AssignmentsShowProps = {
    subject: Subject;
    assignment: Assignment;
    roster: RosterEntry[];
    canDelete: boolean;
};

export default function AssignmentsShow({ subject, assignment, roster, canDelete }: AssignmentsShowProps) {
    return (
        <>
            <PageHeader
                title={assignment.title}
                description={`${subject.code} · ${subject.batch_name}`}
                parents={[
                    { label: 'Subjects', href: index.url() },
                    { label: subject.code, href: showSubject.url(subject.id) },
                ]}
                actions={
                    <>
                        {canDelete && <DeleteAssignmentButton assignment={assignment} />}
                        <Button asChild variant="surface" size="sm">
                            <Link href={edit(assignment.id)}>Edit</Link>
                        </Button>
                        <ExtendDeadlineDialog key={assignment.due_at} assignment={assignment} />
                    </>
                }
            />
            <AssignmentDetails assignment={assignment} attachmentUrl={attachment.url(assignment.id)} />
            <SubmissionRoster roster={roster} totalMarks={assignment.total_marks} />
        </>
    );
}

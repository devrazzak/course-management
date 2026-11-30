import { Link } from '@inertiajs/react';
import { Alert, AlertTitle, Button } from '@rax-ds/ui';

import { AssignmentCards } from '@/components/assignments/assignment-cards';
import { LectureActions } from '@/components/lectures/lecture-actions';
import { LectureCards } from '@/components/lectures/lecture-cards';
import { PageHeader } from '@/components/page-header';
import { SectionHeader } from '@/components/section-header';
import { ArchiveButton } from '@/components/subjects/archive-button';
import { edit, index } from '@/routes/teacher/subjects';
import { create as createAssignment } from '@/routes/teacher/subjects/assignments';
import { create as createLecture } from '@/routes/teacher/subjects/lectures';
import type { Assignment, Lecture, Subject } from '@/types/models';

type SubjectsShowProps = {
    subject: Subject;
    lectures: Lecture[];
    assignments: Assignment[];
};

export default function SubjectsShow({ subject, lectures, assignments }: SubjectsShowProps) {
    return (
        <>
            <PageHeader
                title={`${subject.code}: ${subject.title}`}
                bannerId={subject.id}
                description={`${subject.batch_name} · ${subject.semester}`}
                parents={[{ label: 'Subjects', href: index.url() }]}
                actions={
                    <>
                        <ArchiveButton subject={subject} />
                        <Button asChild variant="surface" size="sm">
                            <Link href={edit(subject.id)}>Edit subject</Link>
                        </Button>
                    </>
                }
            />
            {subject.is_archived && (
                <Alert variant="warning-subtle">
                    <AlertTitle>This subject is archived. Students do not see it.</AlertTitle>
                </Alert>
            )}

            <section className="flex flex-col gap-4">
                <SectionHeader
                    title="Lectures"
                    action={
                        <Button asChild size="xs">
                            <Link href={createLecture(subject.id)}>Upload lecture</Link>
                        </Button>
                    }
                />
                <LectureCards
                    lectures={lectures}
                    actions={lecture => <LectureActions lecture={lecture} />}
                    empty="No lectures yet. Upload the first one."
                />
            </section>

            <section className="flex flex-col gap-4">
                <SectionHeader
                    title="Assignments"
                    action={
                        <Button asChild size="xs">
                            <Link href={createAssignment(subject.id)}>Create assignment</Link>
                        </Button>
                    }
                />
                <AssignmentCards assignments={assignments} empty="No assignments yet. Create the first one." />
            </section>
        </>
    );
}

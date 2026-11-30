import { Link } from '@inertiajs/react';
import { Alert, AlertTitle, Button } from '@rax-ds/ui';

import { LectureActions } from '@/components/lectures/lecture-actions';
import { LectureTable } from '@/components/lectures/lecture-table';
import { PageHeader } from '@/components/page-header';
import { SectionHeader } from '@/components/section-header';
import { ArchiveButton } from '@/components/subjects/archive-button';
import { edit, index } from '@/routes/teacher/subjects';
import { create as createLecture } from '@/routes/teacher/subjects/lectures';
import type { Lecture, Subject } from '@/types/models';

type SubjectsShowProps = {
    subject: Subject;
    lectures: Lecture[];
};

export default function SubjectsShow({ subject, lectures }: SubjectsShowProps) {
    return (
        <>
            <PageHeader
                title={`${subject.code}: ${subject.title}`}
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
                <LectureTable
                    lectures={lectures}
                    actions={lecture => <LectureActions lecture={lecture} />}
                    empty="No lectures yet. Upload the first one."
                />
            </section>
        </>
    );
}

import { Button } from '@rax-ds/ui';

import { StudentAssignmentTable } from '@/components/assignments/student-assignment-table';
import { LectureTable } from '@/components/lectures/lecture-table';
import { PageHeader } from '@/components/page-header';
import { SectionHeader } from '@/components/section-header';
import { download } from '@/routes/student/lectures';
import { index } from '@/routes/student/subjects';
import type { Lecture, StudentAssignment, Subject } from '@/types/models';

type SubjectsShowProps = {
    subject: Subject;
    lectures: Lecture[];
    assignments: StudentAssignment[];
};

export default function SubjectsShow({ subject, lectures, assignments }: SubjectsShowProps) {
    return (
        <>
            <PageHeader
                title={`${subject.code}: ${subject.title}`}
                description={`${subject.teacher_name} · ${subject.semester}`}
                parents={[{ label: 'Subjects', href: index.url() }]}
            />

            <section className="flex flex-col gap-4">
                <SectionHeader title="Assignments" />
                <StudentAssignmentTable assignments={assignments} />
            </section>

            <section className="flex flex-col gap-4">
                <SectionHeader title="Lectures" />
                <LectureTable
                    lectures={lectures}
                    actions={lecture => (
                        <Button asChild variant="surface" size="xs">
                            <a href={download.url(lecture.id)}>Download</a>
                        </Button>
                    )}
                    empty="No lectures yet."
                />
            </section>
        </>
    );
}

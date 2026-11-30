import { Button } from '@rax-ds/ui';

import { StudentAssignmentCards } from '@/components/assignments/student-assignment-cards';
import { LectureCards } from '@/components/lectures/lecture-cards';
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
                bannerId={subject.id}
                description={`${subject.teacher_name} · ${subject.semester}`}
                parents={[{ label: 'Subjects', href: index.url() }]}
            />

            <section className="flex flex-col gap-4">
                <SectionHeader title="Assignments" />
                <StudentAssignmentCards assignments={assignments} empty="No assignments yet." />
            </section>

            <section className="flex flex-col gap-4">
                <SectionHeader title="Lectures" />
                <LectureCards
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

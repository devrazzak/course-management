import { StudentAssignmentCards } from '@/components/assignments/student-assignment-cards';
import { BannerHeader } from '@/components/banner-header';
import { LectureCards } from '@/components/lectures/lecture-cards';
import { PageTabs } from '@/components/page-tabs';
import { SectionHeader } from '@/components/section-header';
import { isToSubmit } from '@/lib/assignment';
import { download } from '@/routes/student/lectures';
import { index, show } from '@/routes/student/subjects';
import type { Lecture, StudentAssignment, Subject } from '@/types/models';

type SubjectsShowProps = {
    subject: Subject;
    lectures: Lecture[];
    assignments: StudentAssignment[];
};

export default function SubjectsShow({ subject, lectures, assignments }: SubjectsShowProps) {
    // The server sends the latest deadline first; the nearest one matters most here
    const toSubmit = assignments.filter(isToSubmit).reverse();
    const others = assignments.filter(assignment => !isToSubmit(assignment));

    return (
        <>
            <BannerHeader
                id={subject.id}
                code={subject.code}
                title={subject.title}
                person={subject.teacher_name}
                detail={`${subject.batch_name} · ${subject.semester}`}
                parents={[{ label: 'Subjects', href: index.url() }]}
                stats={[
                    {
                        label: 'To submit',
                        value: toSubmit.length,
                        href: show.url(subject.id, { query: { tab: 'assignments' } }),
                    },
                    { label: 'Graded', value: assignments.filter(({ status }) => status === 'graded').length },
                    { label: 'Assignments', value: assignments.length },
                    { label: 'Lectures', value: lectures.length },
                ]}
            />
            <PageTabs
                defaultValue="lectures"
                tabs={[
                    {
                        value: 'lectures',
                        label: 'Lectures',
                        content: (
                            <LectureCards
                                lectures={lectures}
                                downloadUrl={id => download.url(id)}
                                empty="No lectures yet."
                            />
                        ),
                    },
                    {
                        value: 'assignments',
                        label: 'Assignments',
                        content: (
                            <>
                                <SectionHeader title="To submit" />
                                <StudentAssignmentCards assignments={toSubmit} empty="Nothing to submit right now." />
                                {others.length > 0 && (
                                    <>
                                        <SectionHeader title="Submitted and closed" />
                                        <StudentAssignmentCards assignments={others} empty="" />
                                    </>
                                )}
                            </>
                        ),
                    },
                ]}
            />
        </>
    );
}

import { StudentAssignmentGroups } from '@/components/assignments/student-assignment-groups';
import { BannerHeader } from '@/components/banner-header';
import { ExamSections } from '@/components/exam-sections';
import { LectureCards } from '@/components/lectures/lecture-cards';
import { PageTabs } from '@/components/page-tabs';
import { isToSubmit } from '@/lib/assignment';
import { download, view } from '@/routes/student/lectures';
import { index } from '@/routes/student/subjects';
import type { Lecture, Option, StudentAssignment, Subject } from '@/types/models';

type SubjectsShowProps = {
    subject: Subject;
    exams: Option[];
    lectures: Lecture[];
    assignments: StudentAssignment[];
};

export default function SubjectsShow({ subject, exams, lectures, assignments }: SubjectsShowProps) {
    return (
        <>
            <BannerHeader
                id={subject.id}
                code={subject.code}
                title={subject.title}
                person={subject.teacher_name}
                personAvatarUrl={subject.teacher_avatar_url}
                detail={`${subject.batch_name} · ${subject.semester}`}
                parents={[{ label: 'Subjects', href: index.url() }]}
                stats={[
                    { label: 'Lectures', value: lectures.length },
                    { label: 'Assignments', value: assignments.length },
                    { label: 'Submitted and closed', value: assignments.filter(item => !isToSubmit(item)).length },
                ]}
            />
            <PageTabs
                defaultValue="lectures"
                tabs={[
                    {
                        value: 'lectures',
                        label: 'Lectures',
                        content: (
                            <ExamSections exams={exams} items={lectures} empty="No lectures yet.">
                                {items => (
                                    <LectureCards
                                        lectures={items}
                                        downloadUrl={id => download.url(id)}
                                        viewUrl={id => view.url(id)}
                                    />
                                )}
                            </ExamSections>
                        ),
                    },
                    {
                        value: 'assignments',
                        label: 'Assignments',
                        content: (
                            <ExamSections exams={exams} items={assignments} empty="No assignments yet.">
                                {items => <StudentAssignmentGroups assignments={items} />}
                            </ExamSections>
                        ),
                    },
                ]}
            />
        </>
    );
}

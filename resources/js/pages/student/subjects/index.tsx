import { PageHeader } from '@/components/page-header';
import { SemesterSelect } from '@/components/subjects/semester-select';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import { index, show } from '@/routes/student/subjects';
import type { Option, Subject } from '@/types/models';

type SubjectsIndexProps = {
    semesters: Option[];
    semester: string | null;
    subjects: Subject[];
};

export default function SubjectsIndex({ semesters, semester, subjects }: SubjectsIndexProps) {
    return (
        <>
            <PageHeader
                title="Subjects"
                actions={<SemesterSelect semesters={semesters} semester={semester} indexUrl={index.url} />}
            />
            <SubjectGrid
                subjects={subjects}
                showUrl={id => show.url(id)}
                owner={subject => subject.teacher_name}
                empty="Your batch has no subjects yet."
            />
        </>
    );
}

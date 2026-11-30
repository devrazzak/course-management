import { PageHeader } from '@/components/page-header';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import { index, show } from '@/routes/teacher/subjects';
import type { Subject } from '@/types/models';

export default function ArchivedSubjects({ subjects }: { subjects: Subject[] }) {
    return (
        <>
            <PageHeader
                title="Archived subjects"
                description="Students do not see these subjects. Open one to restore it."
                parents={[{ label: 'Subjects', href: index.url() }]}
            />
            <SubjectGrid
                subjects={subjects}
                showUrl={id => show.url(id)}
                owner={subject => subject.batch_name}
                showSemester
                empty="No archived subjects."
            />
        </>
    );
}

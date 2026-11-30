import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { PageHeader } from '@/components/page-header';
import { SemesterSelect } from '@/components/subjects/semester-select';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import { archived, create, index, show } from '@/routes/teacher/subjects';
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
                actions={
                    <>
                        <SemesterSelect semesters={semesters} semester={semester} indexUrl={index.url} />
                        <Button asChild variant="surface" size="sm">
                            <Link href={archived()}>Archived</Link>
                        </Button>
                        <Button asChild size="sm">
                            <Link href={create()}>Create subject</Link>
                        </Button>
                    </>
                }
            />
            <SubjectGrid
                subjects={subjects}
                showUrl={id => show.url(id)}
                owner={subject => subject.batch_name}
                empty="You have no active subjects. Create your first subject."
            />
        </>
    );
}

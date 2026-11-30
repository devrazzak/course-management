import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';

import { FormDialog } from '@/components/form/form-dialog';
import { PageHeader } from '@/components/page-header';
import { SemesterSelect } from '@/components/subjects/semester-select';
import { CreateSubjectForm } from '@/components/subjects/subject-form';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import { archived, index, show } from '@/routes/teacher/subjects';
import type { Option, Subject } from '@/types/models';

type SubjectsIndexProps = {
    semesters: Option[];
    semester: string | null;
    subjects: Subject[];
    batches: Option[];
    terms: Option[];
};

export default function SubjectsIndex({ semesters, semester, subjects, batches, terms }: SubjectsIndexProps) {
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
                        <FormDialog
                            title="Create subject"
                            description="Every student of the batch will see the subject."
                            trigger={<Button size="sm">Create subject</Button>}
                        >
                            <CreateSubjectForm batches={batches} terms={terms} />
                        </FormDialog>
                    </>
                }
            />
            <SubjectGrid
                subjects={subjects}
                showUrl={id => show.url(id)}
                empty="You have no active subjects. Create your first subject."
            />
        </>
    );
}

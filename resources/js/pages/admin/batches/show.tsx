import { BatchDetails, type BatchDetailsProps } from '@/components/batches/batch-details';
import { BatchStudents } from '@/components/batches/batch-students';
import { BatchSubjectActions } from '@/components/batches/batch-subject-actions';
import { PageTabs } from '@/components/page-tabs';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import { archivedSubjects, destroy, index, show } from '@/routes/admin/batches';
import { show as showSubject } from '@/routes/teacher/subjects';
import type { Option, Subject } from '@/types/models';

type AdminBatchesShowProps = BatchDetailsProps & {
    semesters: Option[];
    semester: string | null;
    subjects: Subject[];
    teachers: Option[];
    terms: Option[];
};

export default function AdminBatchesShow({
    semesters,
    semester,
    subjects,
    teachers,
    terms,
    ...props
}: AdminBatchesShowProps) {
    const { batch, students } = props;

    return (
        <BatchDetails
            {...props}
            indexUrl={index.url()}
            destroy={destroy(batch.id)}
            stats={[
                { label: 'Students', value: students.meta.total },
                { label: 'Active subjects', value: batch.subjects_count ?? 0 },
            ]}
        >
            <PageTabs
                defaultValue="students"
                tabs={[
                    { value: 'students', label: 'Students', content: <BatchStudents students={students} /> },
                    {
                        value: 'subjects',
                        label: 'Subjects',
                        action: (
                            <BatchSubjectActions
                                batch={batch}
                                semesters={semesters}
                                semester={semester}
                                pageUrl={options => show.url(batch.id, options)}
                                archivedUrl={archivedSubjects.url(batch.id)}
                                teachers={teachers}
                                terms={terms}
                            />
                        ),
                        content: (
                            <SubjectGrid
                                subjects={subjects}
                                showUrl={id => showSubject.url(id)}
                                empty="This batch has no active subjects."
                            />
                        ),
                    },
                ]}
            />
        </BatchDetails>
    );
}

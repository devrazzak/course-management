import { BatchDetails, type BatchDetailsProps } from '@/components/batches/batch-details';
import { BatchStudents } from '@/components/batches/batch-students';
import { BatchSubjectActions } from '@/components/batches/batch-subject-actions';
import { PageTabs } from '@/components/page-tabs';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import { archivedSubjects, destroy, index, show } from '@/routes/teacher/batches';
import { show as showSubject } from '@/routes/teacher/subjects';
import type { Option, Subject } from '@/types/models';

type TeacherBatchesShowProps = BatchDetailsProps & {
    semesters: Option[];
    semester: string | null;
    subjects: Subject[];
    terms: Option[];
};

export default function TeacherBatchesShow({
    semesters,
    semester,
    subjects,
    terms,
    ...props
}: TeacherBatchesShowProps) {
    const { batch, students } = props;

    return (
        <BatchDetails
            {...props}
            indexUrl={index.url()}
            destroy={destroy(batch.id)}
            stats={[
                { label: 'Your subjects', value: batch.subjects_count ?? 0 },
                { label: 'Students', value: students.meta.total },
            ]}
        >
            <PageTabs
                defaultValue={students.meta.current_page > 1 ? 'students' : 'subjects'}
                tabs={[
                    {
                        value: 'subjects',
                        label: 'Your subjects',
                        action: (
                            <BatchSubjectActions
                                batch={batch}
                                semesters={semesters}
                                semester={semester}
                                pageUrl={options => show.url(batch.id, options)}
                                archivedUrl={archivedSubjects.url(batch.id)}
                                terms={terms}
                            />
                        ),
                        content: (
                            <SubjectGrid
                                subjects={subjects}
                                showUrl={id => showSubject.url(id)}
                                empty="You have no active subjects in this batch."
                            />
                        ),
                    },
                    { value: 'students', label: 'Students', content: <BatchStudents students={students} /> },
                ]}
            />
        </BatchDetails>
    );
}

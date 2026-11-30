import { BatchDetails, type BatchDetailsProps } from '@/components/batches/batch-details';
import { BatchStudents } from '@/components/batches/batch-students';
import { PageTabs } from '@/components/page-tabs';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import { destroy, index } from '@/routes/teacher/batches';
import { show } from '@/routes/teacher/subjects';
import type { Subject } from '@/types/models';

type TeacherBatchesShowProps = BatchDetailsProps & { subjects: Subject[] };

export default function TeacherBatchesShow({ subjects, ...props }: TeacherBatchesShowProps) {
    const { batch, students } = props;

    return (
        <BatchDetails
            {...props}
            indexUrl={index.url()}
            destroy={destroy(batch.id)}
            stats={[
                { label: 'Your subjects', value: subjects.length },
                { label: 'Students', value: students.meta.total },
            ]}
        >
            <PageTabs
                defaultValue={students.meta.current_page > 1 ? 'students' : 'subjects'}
                tabs={[
                    {
                        value: 'subjects',
                        label: 'Your subjects',
                        content: (
                            <SubjectGrid
                                subjects={subjects}
                                showUrl={id => show.url(id)}
                                showSemester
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

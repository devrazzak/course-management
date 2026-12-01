import { PageHeader } from '@/components/page-header';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import { show as showSubject } from '@/routes/teacher/subjects';
import type { Batch, Subject } from '@/types/models';

type ArchivedBatchSubjectsProps = {
    batch: Batch;
    subjects: Subject[];
    batchesUrl: string;
    /** The subjects tab of the batch. */
    batchUrl: string;
};

export function ArchivedBatchSubjects({ batch, subjects, batchesUrl, batchUrl }: ArchivedBatchSubjectsProps) {
    return (
        <>
            <PageHeader
                title="Archived subjects"
                description="Students do not see these subjects. Open one to restore it."
                parents={[
                    { label: 'Batches', href: batchesUrl },
                    { label: batch.name, href: batchUrl },
                ]}
            />
            <SubjectGrid
                subjects={subjects}
                showUrl={id => showSubject.url(id)}
                showSemester
                empty="This batch has no archived subjects."
            />
        </>
    );
}

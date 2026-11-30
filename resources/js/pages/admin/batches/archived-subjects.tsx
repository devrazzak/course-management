import { PageHeader } from '@/components/page-header';
import { SubjectGrid } from '@/components/subjects/subject-grid';
import { index, show } from '@/routes/admin/batches';
import { show as showSubject } from '@/routes/teacher/subjects';
import type { Batch, Subject } from '@/types/models';

export default function ArchivedBatchSubjects({ batch, subjects }: { batch: Batch; subjects: Subject[] }) {
    return (
        <>
            <PageHeader
                title="Archived subjects"
                description="Students do not see these subjects. Open one to restore it."
                parents={[
                    { label: 'Batches', href: index.url() },
                    { label: batch.name, href: show.url(batch.id, { query: { tab: 'subjects' } }) },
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

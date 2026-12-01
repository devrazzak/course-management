import { ArchivedBatchSubjects } from '@/components/batches/archived-batch-subjects';
import { index, show } from '@/routes/teacher/batches';
import type { Batch, Subject } from '@/types/models';

export default function TeacherArchivedBatchSubjects({ batch, subjects }: { batch: Batch; subjects: Subject[] }) {
    return (
        <ArchivedBatchSubjects
            batch={batch}
            subjects={subjects}
            batchesUrl={index.url()}
            batchUrl={show.url(batch.id, { query: { tab: 'subjects' } })}
        />
    );
}

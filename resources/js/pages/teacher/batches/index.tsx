import { BatchList } from '@/components/batches/batch-list';
import { CreateBatchDialog } from '@/components/batches/create-batch-dialog';
import { PageHeader } from '@/components/page-header';
import { show, store } from '@/routes/teacher/batches';
import type { Batch, Paginated } from '@/types/models';

export default function TeacherBatchesIndex({ batches }: { batches: Paginated<Batch> }) {
    return (
        <>
            <PageHeader
                title="Batches"
                description="Batches you created or teach in."
                actions={<CreateBatchDialog action={store()} />}
            />
            <BatchList
                batches={batches}
                showUrl={id => show.url(id)}
                empty="You have no batches yet. Create one, or create a subject in an existing batch."
            />
        </>
    );
}

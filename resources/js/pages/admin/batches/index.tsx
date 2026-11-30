import { BatchList } from '@/components/batches/batch-list';
import { CreateBatchDialog } from '@/components/batches/create-batch-dialog';
import { PageHeader } from '@/components/page-header';
import { show, store } from '@/routes/admin/batches';
import type { Batch, Paginated } from '@/types/models';

export default function AdminBatchesIndex({ batches }: { batches: Paginated<Batch> }) {
    return (
        <>
            <PageHeader
                title="Batches"
                description="Every batch in the university."
                actions={<CreateBatchDialog action={store()} />}
            />
            <BatchList batches={batches} showUrl={id => show.url(id)} empty="No batches yet." />
        </>
    );
}

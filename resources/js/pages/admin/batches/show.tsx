import { BatchDetails, type BatchDetailsProps } from '@/components/batches/batch-details';
import { destroy, index } from '@/routes/admin/batches';

export default function AdminBatchesShow(props: BatchDetailsProps) {
    return <BatchDetails {...props} indexUrl={index.url()} destroy={destroy(props.batch.id)} />;
}

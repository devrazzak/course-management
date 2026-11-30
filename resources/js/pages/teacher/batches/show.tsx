import { BatchDetails, type BatchDetailsProps } from '@/components/batches/batch-details';
import { destroy, index } from '@/routes/teacher/batches';

export default function TeacherBatchesShow(props: BatchDetailsProps) {
    return <BatchDetails {...props} indexUrl={index.url()} destroy={destroy(props.batch.id)} />;
}

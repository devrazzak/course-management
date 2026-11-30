import { BatchDetails, type BatchDetailsProps } from '@/components/batches/batch-details';
import { BatchStudents } from '@/components/batches/batch-students';
import { destroy, index } from '@/routes/admin/batches';

export default function AdminBatchesShow(props: BatchDetailsProps) {
    return (
        <BatchDetails
            {...props}
            indexUrl={index.url()}
            destroy={destroy(props.batch.id)}
            stats={[{ label: 'Students', value: props.students.meta.total }]}
        >
            <BatchStudents students={props.students} />
        </BatchDetails>
    );
}

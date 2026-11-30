import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { BlockedDeleteButton } from '@/components/blocked-delete-button';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import type { Batch } from '@/types/models';
import type { RouteDefinition } from '@/wayfinder';

type DeleteBatchButtonProps = { batch: Batch; canDelete: boolean; destroy: RouteDefinition<'delete'> };

export function DeleteBatchButton({ batch, canDelete, destroy }: DeleteBatchButtonProps) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    if (!canDelete) {
        return (
            <BlockedDeleteButton reason="A batch with students or any subjects, also archived ones, cannot be deleted" />
        );
    }

    const confirmDelete = () =>
        setConfirmation({
            title: `Delete ${batch.name}?`,
            description: 'The batch has no students or subjects. This cannot be undone.',
            confirmLabel: 'Delete',
            action: destroy,
            destructive: true,
        });

    return (
        <>
            <Button variant="destructive" size="sm" onClick={confirmDelete}>
                Delete
            </Button>
            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
        </>
    );
}

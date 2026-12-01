import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { BlockedDeleteButton } from '@/components/blocked-delete-button';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { deleteWarning } from '@/lib/delete-warning';
import type { Batch, BatchContents } from '@/types/models';
import type { RouteDefinition } from '@/wayfinder';

type DeleteBatchButtonProps = {
    batch: Batch;
    canDelete: boolean;
    destroy: RouteDefinition<'delete'>;
    /** Set for the admin, who can delete a batch that is not empty. */
    contents?: BatchContents;
};

export function DeleteBatchButton({ batch, canDelete, destroy, contents }: DeleteBatchButtonProps) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    if (!canDelete) {
        return (
            <BlockedDeleteButton reason="A batch with students or any subjects, also archived ones, cannot be deleted" />
        );
    }

    const confirmDelete = () =>
        setConfirmation({
            title: `Delete ${batch.name}?`,
            description: deleteWarning(
                contents
                    ? [
                          [contents.students, 'student account'],
                          [contents.subjects, 'subject'],
                          [contents.lectures, 'lecture'],
                          [contents.assignments, 'assignment'],
                          [contents.submissions, 'submission'],
                      ]
                    : [],
            ),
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

import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { BlockedDeleteButton } from '@/components/blocked-delete-button';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { destroy } from '@/routes/teacher/assignments';
import type { Assignment } from '@/types/models';

type DeleteAssignmentButtonProps = { assignment: Assignment; canDelete: boolean };

export function DeleteAssignmentButton({ assignment, canDelete }: DeleteAssignmentButtonProps) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    if (!canDelete) {
        return <BlockedDeleteButton reason="An assignment with submissions cannot be deleted" />;
    }

    const confirmDelete = () =>
        setConfirmation({
            title: `Delete ${assignment.title}?`,
            description: assignment.has_attachment
                ? 'The question file is deleted too. This cannot be undone.'
                : 'This cannot be undone.',
            confirmLabel: 'Delete',
            action: destroy(assignment.id),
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

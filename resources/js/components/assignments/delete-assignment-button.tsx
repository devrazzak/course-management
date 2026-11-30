import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { destroy } from '@/routes/teacher/assignments';
import type { Assignment } from '@/types/models';

export function DeleteAssignmentButton({ assignment }: { assignment: Assignment }) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    const confirmDelete = () =>
        setConfirmation({
            title: `Delete ${assignment.title}?`,
            description: 'Nobody has submitted yet. This cannot be undone.',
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

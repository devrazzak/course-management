import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { BlockedDeleteButton } from '@/components/blocked-delete-button';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { destroy } from '@/routes/teacher/subjects';
import type { Subject } from '@/types/models';

type DeleteSubjectButtonProps = { subject: Subject; canDelete: boolean };

export function DeleteSubjectButton({ subject, canDelete }: DeleteSubjectButtonProps) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    if (!canDelete) {
        return <BlockedDeleteButton reason="A subject with lectures or assignments can only be archived" />;
    }

    const confirmDelete = () =>
        setConfirmation({
            title: `Delete ${subject.code}?`,
            description: 'The subject has no lectures or assignments. This cannot be undone.',
            confirmLabel: 'Delete',
            action: destroy(subject.id),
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

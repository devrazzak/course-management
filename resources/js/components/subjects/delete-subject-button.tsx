import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { BlockedDeleteButton } from '@/components/blocked-delete-button';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { deleteWarning } from '@/lib/delete-warning';
import { destroy } from '@/routes/teacher/subjects';
import type { Subject } from '@/types/models';

type DeleteSubjectButtonProps = {
    subject: Subject;
    canDelete: boolean;
    contents: { lectures: number; assignments: number; submissions: number };
};

export function DeleteSubjectButton({ subject, canDelete, contents }: DeleteSubjectButtonProps) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    if (!canDelete) {
        return <BlockedDeleteButton reason="A subject with lectures or assignments can only be archived" />;
    }

    const confirmDelete = () =>
        setConfirmation({
            title: `Delete ${subject.code}?`,
            description: deleteWarning([
                [contents.lectures, 'lecture'],
                [contents.assignments, 'assignment'],
                [contents.submissions, 'submission'],
            ]),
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

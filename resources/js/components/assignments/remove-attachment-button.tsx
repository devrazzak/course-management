import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { removeAttachment } from '@/routes/teacher/assignments';

export function RemoveAttachmentButton({ assignmentId }: { assignmentId: number }) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    const confirmRemove = () =>
        setConfirmation({
            title: 'Remove the question file?',
            description: 'Students can no longer download it. This cannot be undone.',
            confirmLabel: 'Remove',
            action: removeAttachment(assignmentId),
            destructive: true,
        });

    return (
        <>
            <Button variant="destructive" size="xs" onClick={confirmRemove}>
                Remove
            </Button>
            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
        </>
    );
}

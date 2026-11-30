import { router } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { archive, restore } from '@/routes/teacher/subjects';
import type { Subject } from '@/types/models';

export function ArchiveButton({ subject }: { subject: Subject }) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    if (subject.is_archived) {
        return (
            <Button variant="surface" size="sm" onClick={() => router.visit(restore(subject.id))}>
                Restore
            </Button>
        );
    }

    const confirmArchive = () =>
        setConfirmation({
            title: `Archive ${subject.code}?`,
            description: 'Students will no longer see the subject. You can restore it later.',
            confirmLabel: 'Archive',
            action: archive(subject.id),
            destructive: true,
        });

    return (
        <>
            <Button variant="surface" size="sm" onClick={confirmArchive}>
                Archive
            </Button>
            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
        </>
    );
}

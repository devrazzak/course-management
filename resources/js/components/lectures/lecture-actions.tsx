import { Link } from '@inertiajs/react';
import { Button } from '@rax-ds/ui';
import { useState } from 'react';

import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { destroy, download, edit } from '@/routes/teacher/lectures';
import type { Lecture } from '@/types/models';

export function LectureActions({ lecture }: { lecture: Lecture }) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

    const confirmDelete = () =>
        setConfirmation({
            title: `Delete lecture ${lecture.lecture_no}?`,
            description: 'The lecture and its file are deleted. This cannot be undone.',
            confirmLabel: 'Delete',
            action: destroy(lecture.id),
            destructive: true,
        });

    return (
        <div className="flex justify-end gap-2">
            <Button asChild variant="surface" size="xs">
                <a href={download.url(lecture.id)}>Download</a>
            </Button>
            <Button asChild variant="surface" size="xs">
                <Link href={edit(lecture.id)}>Edit</Link>
            </Button>
            <Button variant="destructive" size="xs" onClick={confirmDelete}>
                Delete
            </Button>
            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
        </div>
    );
}

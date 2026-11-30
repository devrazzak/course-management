import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, IconButton } from '@rax-ds/ui';
import { useState } from 'react';

import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { FormDialog } from '@/components/form/form-dialog';
import { MoreIcon } from '@/components/icons';
import { EditLectureForm } from '@/components/lectures/lecture-form';
import { destroy } from '@/routes/teacher/lectures';
import type { Lecture, Option, UploadLimits } from '@/types/models';

export function LectureMenu({ lecture, exams, limits }: { lecture: Lecture; exams: Option[]; limits: UploadLimits }) {
    const [editing, setEditing] = useState(false);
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
        <>
            <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                    <IconButton variant="ghost" size="xs" label={`Actions for ${lecture.title}`} className="-mr-2">
                        <MoreIcon />
                    </IconButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" size="sm">
                    <DropdownMenuItem onSelect={() => setEditing(true)}>Edit</DropdownMenuItem>
                    <DropdownMenuItem variant="destructive" onSelect={confirmDelete}>
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <FormDialog
                title="Edit lecture"
                description="Students see the change at once."
                open={editing}
                onOpenChange={setEditing}
            >
                <EditLectureForm lecture={lecture} exams={exams} limits={limits} />
            </FormDialog>
            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
        </>
    );
}

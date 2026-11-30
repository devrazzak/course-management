import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@rax-ds/ui';
import { useState } from 'react';

import { BlockedDeleteItem } from '@/components/admin/blocked-delete-item';
import { ChangeBatchDialog } from '@/components/admin/change-batch-dialog';
import { RejectTeacherDialog } from '@/components/admin/reject-teacher-dialog';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { approve, destroy, disable, enable, resetPassword } from '@/routes/admin/users';
import type { Option, User } from '@/types/models';

export function UserRowActions({ user, batches }: { user: User; batches: Option[] }) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
    const [changingBatch, setChangingBatch] = useState(false);
    const [rejecting, setRejecting] = useState(false);

    const confirmations: (Confirmation & { allowed: boolean })[] = [
        {
            allowed: user.can.review,
            title: `Approve ${user.name}?`,
            description: 'The teacher will be able to log in.',
            confirmLabel: 'Approve',
            action: approve(user.id),
        },
        {
            allowed: user.can.reset_password,
            title: `Reset the password of ${user.name}?`,
            description: 'The password becomes the university ID and must be changed at the next login.',
            confirmLabel: 'Reset password',
            action: resetPassword(user.id),
        },
        {
            allowed: user.can.enable,
            title: `Enable ${user.name}?`,
            description: 'The user will be able to log in again.',
            confirmLabel: 'Enable',
            action: enable(user.id),
        },
        {
            allowed: user.can.disable,
            title: `Disable ${user.name}?`,
            description: 'The user is logged out and cannot log in until enabled again. No data is deleted.',
            confirmLabel: 'Disable',
            action: disable(user.id),
            destructive: true,
        },
        {
            allowed: user.can.delete,
            title: `Delete ${user.name}?`,
            description: 'The account has no submissions, subjects or batches. This cannot be undone.',
            confirmLabel: 'Delete',
            action: destroy(user.id),
            destructive: true,
        },
    ];
    const allowed = confirmations.filter(item => item.allowed);

    if (allowed.length === 0 && !user.can.change_batch) {
        return null;
    }

    return (
        <>
            <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                    <Button variant="surface" size="xs" aria-label={`Actions for ${user.name}`}>
                        Actions
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" size="sm">
                    {user.can.change_batch && (
                        <DropdownMenuItem onSelect={() => setChangingBatch(true)}>Change batch</DropdownMenuItem>
                    )}
                    {allowed.map(item => (
                        <DropdownMenuItem
                            key={item.confirmLabel}
                            variant={item.destructive ? 'destructive' : undefined}
                            onSelect={() => setConfirmation(item)}
                        >
                            {item.confirmLabel}
                        </DropdownMenuItem>
                    ))}
                    {user.can.review && (
                        <DropdownMenuItem variant="destructive" onSelect={() => setRejecting(true)}>
                            Reject
                        </DropdownMenuItem>
                    )}
                    {!user.can.delete && (
                        <BlockedDeleteItem reason="A user with submissions, subjects or batches can only be disabled" />
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
            <RejectTeacherDialog teacher={user} open={rejecting} onClose={() => setRejecting(false)} />
            <ChangeBatchDialog
                student={user}
                batches={batches}
                open={changingBatch}
                onClose={() => setChangingBatch(false)}
            />
        </>
    );
}

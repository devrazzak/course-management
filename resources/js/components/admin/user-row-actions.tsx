import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@rax-ds/ui';
import { useState } from 'react';

import { ChangeBatchDialog } from '@/components/admin/change-batch-dialog';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { approve, disable, enable, reject, resetPassword } from '@/routes/admin/users';
import type { Option, User } from '@/types/models';

export function UserRowActions({ user, batches }: { user: User; batches: Option[] }) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
    const [changingBatch, setChangingBatch] = useState(false);

    const confirmations: (Confirmation & { allowed: boolean })[] = [
        {
            allowed: user.can.review,
            title: `Approve ${user.name}?`,
            description: 'The teacher will be able to log in.',
            confirmLabel: 'Approve',
            action: approve(user.id),
        },
        {
            allowed: user.can.review,
            title: `Reject ${user.name}?`,
            description: 'The teacher will not be able to log in.',
            confirmLabel: 'Reject',
            action: reject(user.id),
            destructive: true,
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
                </DropdownMenuContent>
            </DropdownMenu>

            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
            <ChangeBatchDialog
                student={user}
                batches={batches}
                open={changingBatch}
                onClose={() => setChangingBatch(false)}
            />
        </>
    );
}

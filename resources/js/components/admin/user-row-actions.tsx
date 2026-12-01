import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@rax-ds/ui';
import { useState } from 'react';

import { EditUserForm } from '@/components/admin/edit-user-form';
import { RejectTeacherDialog } from '@/components/admin/reject-teacher-dialog';
import { ConfirmDialog, type Confirmation } from '@/components/confirm-dialog';
import { FormDialog } from '@/components/form/form-dialog';
import { deleteWarning } from '@/lib/delete-warning';
import { plural } from '@/lib/plural';
import { approve, destroy, disable, enable, resetPassword } from '@/routes/admin/users';
import type { Option, User } from '@/types/models';

/** The subjects of a teacher and the work of a student go with the account; created batches stay. */
function userDeleteWarning({ subjects_count = 0, submissions_count = 0, created_batches_count = 0 }: User) {
    const warning = deleteWarning([
        [subjects_count, 'subject'],
        [submissions_count, 'submission'],
    ]);
    const lessons = subjects_count > 0 ? ' Subjects go with all their lectures, assignments and submissions.' : '';
    const batches =
        created_batches_count > 0
            ? ` The ${plural(created_batches_count, 'batch', 'batches')} this user created stay and pass to you.`
            : '';

    return warning + lessons + batches;
}

export function UserRowActions({ user, batches }: { user: User; batches: Option[] }) {
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
    const [editing, setEditing] = useState(false);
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
            description: userDeleteWarning(user),
            confirmLabel: 'Delete',
            action: destroy(user.id),
            destructive: true,
        },
    ];
    const allowed = confirmations.filter(item => item.allowed);

    if (allowed.length === 0 && !user.can.update) {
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
                    {user.can.update && <DropdownMenuItem onSelect={() => setEditing(true)}>Edit</DropdownMenuItem>}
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
                </DropdownMenuContent>
            </DropdownMenu>

            <ConfirmDialog confirmation={confirmation} onClose={() => setConfirmation(null)} />
            <RejectTeacherDialog teacher={user} open={rejecting} onClose={() => setRejecting(false)} />
            <FormDialog
                title={`Edit ${user.name}`}
                description="A corrected ID also becomes the password while the default password is in use."
                open={editing}
                onOpenChange={setEditing}
            >
                <EditUserForm user={user} batches={batches} onSaved={() => setEditing(false)} />
            </FormDialog>
        </>
    );
}

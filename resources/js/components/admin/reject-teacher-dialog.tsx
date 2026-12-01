import { useForm } from '@inertiajs/react';
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { TextareaField } from '@/components/form/textarea-field';
import { reject } from '@/routes/admin/users';
import type { User } from '@/types/models';

type RejectTeacherDialogProps = { teacher: User; open: boolean; onClose: () => void };

export function RejectTeacherDialog({ teacher, open, onClose }: RejectTeacherDialogProps) {
    const form = useForm({ reject_reason: '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(reject(teacher.id), { preserveScroll: true, onSuccess: onClose });
    };

    return (
        <Dialog open={open} onOpenChange={isOpen => !isOpen && onClose()}>
            <DialogContent size="sm">
                <form onSubmit={submit} className="flex flex-col gap-5">
                    <DialogHeader>
                        <DialogTitle>Reject {teacher.name}</DialogTitle>
                        <DialogDescription>The teacher will not be able to log in.</DialogDescription>
                    </DialogHeader>
                    <TextareaField
                        id="reject_reason"
                        label="Reason"
                        required
                        placeholder="e.g. The teacher ID could not be verified."
                        hint="Only admins see the reason. Up to 255 characters."
                        value={form.data.reject_reason}
                        onValueChange={value => form.setData('reject_reason', value)}
                        error={form.errors.reject_reason}
                    />
                    <DialogFooter>
                        <Button variant="surface" size="sm" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" variant="destructive" size="sm" loading={form.processing}>
                            Reject
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

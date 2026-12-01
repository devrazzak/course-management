import { useForm } from '@inertiajs/react';
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { SelectField } from '@/components/form/select-field';
import { update } from '@/routes/admin/users/batch';
import type { Option, User } from '@/types/models';

type ChangeBatchDialogProps = {
    student: User;
    batches: Option[];
    open: boolean;
    onClose: () => void;
};

export function ChangeBatchDialog({ student, batches, open, onClose }: ChangeBatchDialogProps) {
    const form = useForm({ batch_id: String(student.batch_id ?? '') });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(update(student.id), { preserveScroll: true, onSuccess: onClose });
    };

    return (
        <Dialog open={open} onOpenChange={isOpen => !isOpen && onClose()}>
            <DialogContent size="sm">
                <form onSubmit={submit} className="flex flex-col gap-5">
                    <DialogHeader>
                        <DialogTitle>Change batch</DialogTitle>
                        <DialogDescription>{student.name} will see the subjects of the new batch.</DialogDescription>
                    </DialogHeader>
                    <SelectField
                        id="batch_id"
                        label="Batch"
                        required
                        placeholder="Select a batch"
                        options={batches}
                        value={form.data.batch_id}
                        onValueChange={value => form.setData('batch_id', value)}
                        error={form.errors.batch_id}
                    />
                    <DialogFooter>
                        <Button variant="surface" size="sm" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" size="sm" loading={form.processing}>
                            Save
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

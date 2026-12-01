import { useForm } from '@inertiajs/react';
import {
    Button,
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@rax-ds/ui';
import { useState, type FormEvent } from 'react';

import { TextField } from '@/components/form/text-field';
import { formatDateTime, toDateTimeInput } from '@/lib/date';
import { update } from '@/routes/teacher/assignments/deadline';
import type { Assignment } from '@/types/models';

export function ExtendDeadlineDialog({ assignment }: { assignment: Assignment }) {
    const [open, setOpen] = useState(false);
    const form = useForm({ due_at: toDateTimeInput(assignment.due_at) });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(update(assignment.id), { preserveScroll: true, onSuccess: () => setOpen(false) });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="surface" size="sm">
                    Extend deadline
                </Button>
            </DialogTrigger>
            <DialogContent size="sm">
                <form onSubmit={submit} className="flex flex-col gap-5">
                    <DialogHeader>
                        <DialogTitle>Extend deadline</DialogTitle>
                        <DialogDescription>
                            The current deadline is {formatDateTime(assignment.due_at)}. The new one must be later.
                        </DialogDescription>
                    </DialogHeader>
                    <TextField
                        id="due_at"
                        label="New deadline"
                        required
                        type="datetime-local"
                        value={form.data.due_at}
                        onValueChange={value => form.setData('due_at', value)}
                        error={form.errors.due_at}
                    />
                    <DialogFooter>
                        <Button type="submit" size="sm" loading={form.processing}>
                            Extend deadline
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

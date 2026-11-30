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
import type { FormEvent } from 'react';

import { TextField } from '@/components/form/text-field';
import type { RouteDefinition } from '@/wayfinder';

export function CreateBatchDialog({ action }: { action: RouteDefinition<'post'> }) {
    const form = useForm({ name: '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(action);
    };

    return (
        <Dialog onOpenChange={() => form.resetAndClearErrors()}>
            <DialogTrigger asChild>
                <Button size="sm">Create batch</Button>
            </DialogTrigger>
            <DialogContent size="sm">
                <form onSubmit={submit} className="flex flex-col gap-5">
                    <DialogHeader>
                        <DialogTitle>Create batch</DialogTitle>
                        <DialogDescription>The name must be unique for the whole university.</DialogDescription>
                    </DialogHeader>
                    <TextField
                        id="name"
                        label="Batch name"
                        placeholder="Batch-67"
                        value={form.data.name}
                        onValueChange={value => form.setData('name', value)}
                        error={form.errors.name}
                    />
                    <DialogFooter>
                        <Button type="submit" size="sm" loading={form.processing}>
                            Create batch
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

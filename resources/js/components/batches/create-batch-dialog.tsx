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
    Field,
    FieldError,
    FieldLabel,
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { RequiredMark } from '@/components/form/required-mark';
import type { RouteDefinition } from '@/wayfinder';

/** Digits only, at most four, and a number never starts with 0. */
function toBatchNumber(text: string) {
    return text.replace(/\D/g, '').replace(/^0+/, '').slice(0, 4);
}

export function CreateBatchDialog({ action }: { action: RouteDefinition<'post'> }) {
    const form = useForm({ number: '' });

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
                    <Field data-invalid={!!form.errors.number}>
                        <FieldLabel htmlFor="number">
                            Batch number
                            <RequiredMark />
                        </FieldLabel>
                        <InputGroup size="sm">
                            <InputGroupAddon>Batch-</InputGroupAddon>
                            <InputGroupInput
                                id="number"
                                inputMode="numeric"
                                autoComplete="off"
                                placeholder="e.g. 68"
                                aria-required
                                aria-invalid={!!form.errors.number}
                                aria-describedby="number-error"
                                value={form.data.number}
                                // No maxLength: it would cut a pasted "Batch-68" before the digits are picked out
                                onChange={event => form.setData('number', toBatchNumber(event.target.value))}
                            />
                        </InputGroup>
                        <FieldError id="number-error">{form.errors.number}</FieldError>
                    </Field>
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

import { Button, DialogClose, DialogFooter, FieldGroup } from '@rax-ds/ui';
import type { FormEvent, ReactNode } from 'react';

type DialogFormProps = { submitLabel: string; processing: boolean; onSubmit: () => void; children: ReactNode };

export function DialogForm({ submitLabel, processing, onSubmit, children }: DialogFormProps) {
    const submit = (event: FormEvent) => {
        event.preventDefault();
        onSubmit();
    };

    return (
        <form onSubmit={submit} className="flex flex-col gap-5">
            <FieldGroup>{children}</FieldGroup>
            <DialogFooter className="sticky -bottom-6">
                <DialogClose asChild>
                    <Button variant="surface" size="sm">
                        Cancel
                    </Button>
                </DialogClose>
                <Button type="submit" size="sm" loading={processing}>
                    {submitLabel}
                </Button>
            </DialogFooter>
        </form>
    );
}

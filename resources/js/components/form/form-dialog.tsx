import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@rax-ds/ui';
import type { ReactNode } from 'react';

type FormDialogProps = {
    title: string;
    description: string;
    /** The button that opens the dialog; without it the parent controls `open`. */
    trigger?: ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Mounted when the dialog opens, so a form inside always starts fresh. */
    children: ReactNode;
};

export function FormDialog({ title, description, trigger, open, onOpenChange, children }: FormDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
            <DialogContent size="lg" className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    );
}

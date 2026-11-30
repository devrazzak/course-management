import { cn, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@rax-ds/ui';
import type { ReactNode } from 'react';

type FormDialogProps = {
    title: string;
    description: string;
    /** The button that opens the dialog; without it the parent controls `open`. */
    trigger?: ReactNode;
    /** Room for a form in two columns. */
    wide?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Mounted when the dialog opens, so a form inside always starts fresh. */
    children: ReactNode;
};

export function FormDialog(props: FormDialogProps) {
    const { title, description, trigger, wide, open, onOpenChange, children } = props;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
            <DialogContent
                size="lg"
                className={cn('max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto', wide && 'sm:max-w-4xl')}
            >
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    );
}

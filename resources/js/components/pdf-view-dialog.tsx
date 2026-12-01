import { Button, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@rax-ds/ui';
import type { ComponentProps } from 'react';

import { EyeIcon } from '@/components/icons';

type PdfViewDialogProps = {
    title: string;
    url: string;
    variant?: ComponentProps<typeof Button>['variant'];
    size?: ComponentProps<typeof Button>['size'];
    className?: string;
};

/** Shows a PDF inside the app. The file loads only when the dialog opens. */
export function PdfViewDialog({ title, url, variant = 'surface', size = 'xs', className }: PdfViewDialogProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant={variant} size={size} className={className} aria-label={`View ${title}`}>
                    <EyeIcon />
                    View
                </Button>
            </DialogTrigger>
            <DialogContent size="full">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>Use Download to keep a copy of the file.</DialogDescription>
                </DialogHeader>
                <iframe src={url} title={title} className="h-[75vh] w-full rounded-lg border border-border" />
            </DialogContent>
        </Dialog>
    );
}

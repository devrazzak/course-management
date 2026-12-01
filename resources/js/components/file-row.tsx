import { Button } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { DocumentIcon, DownloadIcon } from '@/components/icons';
import { PdfViewDialog } from '@/components/pdf-view-dialog';

type FileRowProps = { name: string; detail?: string; href: string; viewUrl?: string; action?: ReactNode };

/** A file that can be downloaded, and viewed when a view URL is given. */
export function FileRow({ name, detail, href, viewUrl, action }: FileRowProps) {
    return (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border p-3 text-sm">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-info-subtle text-info-subtle-foreground">
                <DocumentIcon />
            </span>
            <div className="min-w-0 flex-1 basis-32">
                <p className="truncate font-medium">{name}</p>
                {detail && <p className="text-muted-foreground">{detail}</p>}
            </div>
            {viewUrl && <PdfViewDialog title={name} url={viewUrl} />}
            <Button asChild variant="surface" size="xs">
                <a href={href} aria-label={`Download ${name}`}>
                    <DownloadIcon />
                    Download
                </a>
            </Button>
            {action}
        </div>
    );
}

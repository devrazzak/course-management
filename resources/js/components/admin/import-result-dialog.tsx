import {
    Alert,
    AlertDescription,
    AlertTitle,
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@rax-ds/ui';

import { DataTable, type Column } from '@/components/data-table';

type SkippedRow = { line: number; name: string; university_id: string; reasons: string[] };

export type ImportResultData = { added: number; skipped: SkippedRow[] };

const columns: Column<SkippedRow>[] = [
    { header: 'Line', cell: row => row.line },
    { header: 'Name', cell: row => row.name || '–' },
    { header: 'University ID', cell: row => row.university_id || '–' },
    { header: 'Reason', cell: row => <span className="whitespace-normal">{row.reasons.join(' ')}</span> },
];

/** Opens by itself right after an import. */
export function ImportResultDialog({ result }: { result: ImportResultData }) {
    return (
        <Dialog defaultOpen>
            <DialogContent size="xl" className="max-h-[calc(100dvh-2rem)] grid-cols-[minmax(0,1fr)] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Import result</DialogTitle>
                    <DialogDescription>Rows with a problem are skipped and listed.</DialogDescription>
                </DialogHeader>
                <Alert variant={result.skipped.length > 0 ? 'warning-subtle' : 'info-subtle'}>
                    <AlertTitle>
                        {result.added} added, {result.skipped.length} skipped
                    </AlertTitle>
                    {result.added > 0 && (
                        <AlertDescription>
                            New students log in with their university ID as the password.
                        </AlertDescription>
                    )}
                </Alert>
                {result.skipped.length > 0 && (
                    <DataTable columns={columns} rows={result.skipped} rowKey={row => row.line} empty="" />
                )}
            </DialogContent>
        </Dialog>
    );
}

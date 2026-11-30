import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { EmptyState } from '@/components/empty-state';

export type Column<T> = {
    header: string;
    cell: (row: T) => ReactNode;
    align?: 'right';
};

type DataTableProps<T> = {
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T) => number;
    /** Shown instead of the table when there are no rows. */
    empty: string;
};

export function DataTable<T>({ columns, rows, rowKey, empty }: DataTableProps<T>) {
    if (rows.length === 0) {
        return <EmptyState>{empty}</EmptyState>;
    }

    return (
        <Table className="bg-card">
            <TableHeader>
                <TableRow>
                    {columns.map(column => (
                        <TableHead key={column.header} className={alignClass(column)}>
                            {column.header}
                        </TableHead>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                {rows.map(row => (
                    <TableRow key={rowKey(row)}>
                        {columns.map(column => (
                            <TableCell key={column.header} className={alignClass(column)}>
                                {column.cell(row)}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

function alignClass<T>(column: Column<T>) {
    return column.align === 'right' ? 'text-right' : undefined;
}

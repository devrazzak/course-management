import type { ReactNode } from 'react';

import { DataTable, type Column } from '@/components/data-table';
import { formatDate } from '@/lib/date';
import type { Lecture } from '@/types/models';

type LectureTableProps = {
    lectures: Lecture[];
    actions: (lecture: Lecture) => ReactNode;
    empty: string;
};

export function LectureTable({ lectures, actions, empty }: LectureTableProps) {
    const columns: Column<Lecture>[] = [
        { header: 'No.', cell: lecture => lecture.lecture_no },
        {
            header: 'Title',
            cell: lecture => (
                <div className="flex max-w-xl min-w-56 flex-col whitespace-normal">
                    <span className="font-medium">{lecture.title}</span>
                    {lecture.description && (
                        <span className="whitespace-pre-line text-muted-foreground">{lecture.description}</span>
                    )}
                </div>
            ),
        },
        { header: 'Uploaded', cell: lecture => formatDate(lecture.created_at) },
        { header: 'Actions', align: 'right', cell: actions },
    ];

    return <DataTable columns={columns} rows={lectures} rowKey={lecture => lecture.id} empty={empty} />;
}

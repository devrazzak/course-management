import { Card, CardContent } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { CardList } from '@/components/card-list';
import { Tile } from '@/components/tile';
import { formatDate } from '@/lib/date';
import type { Lecture } from '@/types/models';

type LectureCardsProps = {
    lectures: Lecture[];
    actions: (lecture: Lecture) => ReactNode;
    empty: string;
};

export function LectureCards({ lectures, actions, empty }: LectureCardsProps) {
    return (
        <CardList items={lectures} empty={empty}>
            {lecture => (
                <Card className="h-full">
                    <CardContent className="flex flex-1 gap-4">
                        <Tile value={lecture.lecture_no} label="Lecture" tone="secondary" />
                        <div className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
                            <h3 className="text-base font-semibold">{lecture.title}</h3>
                            <p className="text-muted-foreground">Uploaded {formatDate(lecture.created_at)}</p>
                            {lecture.description && <p className="whitespace-pre-line">{lecture.description}</p>}
                            <div className="mt-auto pt-2">{actions(lecture)}</div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </CardList>
    );
}

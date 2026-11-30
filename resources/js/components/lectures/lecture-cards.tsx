import { Button } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { CardList } from '@/components/card-list';
import { ContentCard } from '@/components/content-card';
import { DocumentIcon, DownloadIcon } from '@/components/icons';
import { formatDate } from '@/lib/date';
import type { Lecture } from '@/types/models';

type LectureCardsProps = {
    lectures: Lecture[];
    downloadUrl: (lectureId: number) => string;
    menu?: (lecture: Lecture) => ReactNode;
    empty?: string;
};

export function LectureCards({ lectures, downloadUrl, menu, empty }: LectureCardsProps) {
    return (
        <CardList items={lectures} empty={empty}>
            {lecture => (
                <ContentCard
                    tone="info"
                    icon={<DocumentIcon />}
                    title={lecture.title}
                    detail={`Lecture ${lecture.lecture_no} · ${formatDate(lecture.created_at)}`}
                    description={lecture.description}
                    menu={menu?.(lecture)}
                    footer={
                        <div className="border-t border-border pt-3">
                            <Button asChild variant="link" size="sm" className="text-secondary hover:text-foreground">
                                <a href={downloadUrl(lecture.id)} aria-label={`Download ${lecture.title}`}>
                                    <DownloadIcon />
                                    Download
                                </a>
                            </Button>
                        </div>
                    }
                />
            )}
        </CardList>
    );
}

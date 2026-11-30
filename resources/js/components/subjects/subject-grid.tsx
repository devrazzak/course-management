import { Grid } from '@rax-ds/ui';

import { BannerCard, CardCounts } from '@/components/banner-card';
import { EmptyState } from '@/components/empty-state';
import { PersonLine } from '@/components/person-line';
import { codeNumber } from '@/lib/code-number';
import type { Subject } from '@/types/models';

type SubjectGridProps = {
    subjects: Subject[];
    showUrl: (subjectId: number) => string;
    showSemester?: boolean;
    empty: string;
};

export function SubjectGrid({ subjects, showUrl, showSemester, empty }: SubjectGridProps) {
    if (subjects.length === 0) {
        return <EmptyState>{empty}</EmptyState>;
    }

    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            {subjects.map(subject => (
                <BannerCard
                    key={subject.id}
                    id={subject.id}
                    href={showUrl(subject.id)}
                    title={subject.title}
                    subtitle={subject.code}
                    mark={codeNumber(subject.code)}
                >
                    <PersonLine
                        name={subject.teacher_name}
                        avatarUrl={subject.teacher_avatar_url}
                        detail={showSemester ? `${subject.batch_name} · ${subject.semester}` : subject.batch_name}
                    />
                    <CardCounts
                        counts={[
                            { label: 'lectures', value: subject.lectures_count },
                            { label: 'assignments', value: subject.assignments_count },
                        ]}
                    />
                </BannerCard>
            ))}
        </Grid>
    );
}

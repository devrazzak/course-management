import { Grid } from '@rax-ds/ui';

import { BannerCard, CardCounts } from '@/components/banner-card';
import { EmptyState } from '@/components/empty-state';
import { PersonLine } from '@/components/person-line';
import { courseNumber } from '@/lib/course-number';
import type { SubjectReport } from '@/types/models';

export function ReportGrid({ subjects }: { subjects: SubjectReport[] }) {
    if (subjects.length === 0) {
        return <EmptyState>No subjects yet.</EmptyState>;
    }

    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            {subjects.map(subject => (
                <BannerCard
                    key={subject.id}
                    id={subject.id}
                    title={subject.title}
                    subtitle={subject.code}
                    mark={courseNumber(subject.code)}
                >
                    <PersonLine name={subject.teacher_name} detail={subject.batch_name} />
                    <CardCounts
                        counts={[
                            { label: 'lectures', value: subject.lectures_count },
                            { label: 'assignments', value: subject.assignments_count },
                            { label: 'submissions', value: subject.submissions_count },
                            { label: 'graded', value: subject.graded_count },
                        ]}
                    />
                </BannerCard>
            ))}
        </Grid>
    );
}

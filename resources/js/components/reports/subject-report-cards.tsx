import { Card, CardContent } from '@rax-ds/ui';

import { CardList } from '@/components/card-list';
import { ProgressMeters } from '@/components/reports/progress-meters';
import { plural } from '@/lib/plural';
import type { SubjectReport } from '@/types/models';

export function SubjectReportCards({ subjects }: { subjects: SubjectReport[] }) {
    return (
        <CardList items={subjects} columns={2} empty="This batch has no subjects yet.">
            {subject => (
                <Card className="h-full">
                    <CardContent className="flex h-full flex-col gap-4">
                        <div className="text-sm">
                            <h2 className="text-base font-semibold">{subject.title}</h2>
                            <p className="text-muted-foreground">
                                {subject.code} · {subject.teacher_name}
                            </p>
                            <p className="text-muted-foreground">
                                {plural(subject.lectures_count, 'lecture')} ·{' '}
                                {plural(subject.assignments_count, 'assignment')}
                            </p>
                        </div>
                        <div className="mt-auto">
                            <ProgressMeters
                                submissions={subject.submissions_count}
                                expected={subject.expected_count}
                                graded={subject.graded_count}
                            />
                        </div>
                    </CardContent>
                </Card>
            )}
        </CardList>
    );
}

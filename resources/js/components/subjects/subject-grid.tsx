import { Link } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, Grid } from '@rax-ds/ui';

import { EmptyState } from '@/components/empty-state';
import type { Subject } from '@/types/models';

type SubjectGridProps = {
    subjects: Subject[];
    showUrl: (subjectId: number) => string;
    /** Who to show on the card: the batch for a teacher, the teacher for a student. */
    owner: (subject: Subject) => string;
    showSemester?: boolean;
    empty: string;
};

export function SubjectGrid({ subjects, showUrl, owner, showSemester, empty }: SubjectGridProps) {
    if (subjects.length === 0) {
        return <EmptyState>{empty}</EmptyState>;
    }

    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            {subjects.map(subject => (
                <Link key={subject.id} href={showUrl(subject.id)} className="rounded-xl">
                    <Card className="h-full gap-4 transition-colors hover:border-foreground">
                        <CardHeader>
                            <CardDescription>{subject.code}</CardDescription>
                            <CardTitle>{subject.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="mt-auto flex flex-col gap-1 text-sm text-muted-foreground">
                            <span>
                                {owner(subject)}
                                {showSemester && ` · ${subject.semester}`}
                            </span>
                            <span>
                                {subject.lectures_count} lectures · {subject.assignments_count} assignments
                            </span>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </Grid>
    );
}

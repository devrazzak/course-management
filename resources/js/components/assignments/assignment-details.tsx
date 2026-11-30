import { Badge, Button, Card, CardContent } from '@rax-ds/ui';

import { formatDateTime } from '@/lib/date';
import type { Assignment } from '@/types/models';

type AssignmentDetailsProps = { assignment: Assignment; attachmentUrl: string };

export function AssignmentDetails({ assignment, attachmentUrl }: AssignmentDetailsProps) {
    return (
        <Card padding="lg">
            <CardContent className="flex flex-col gap-4">
                <dl className="grid gap-4 text-sm sm:grid-cols-3">
                    <div>
                        <dt className="text-muted-foreground">Deadline</dt>
                        <dd className="flex items-center gap-2 font-medium">
                            {formatDateTime(assignment.due_at)}
                            {assignment.is_closed && (
                                <Badge size="sm" variant="secondary">
                                    Closed
                                </Badge>
                            )}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-muted-foreground">Total marks</dt>
                        <dd className="font-medium">{assignment.total_marks}</dd>
                    </div>
                    <div>
                        <dt className="text-muted-foreground">Late submissions</dt>
                        <dd className="font-medium">{assignment.allow_late ? 'Allowed' : 'Not allowed'}</dd>
                    </div>
                </dl>
                {assignment.description && <p className="text-sm whitespace-pre-line">{assignment.description}</p>}
                {assignment.has_attachment && (
                    <Button asChild variant="surface" size="xs" className="self-start">
                        <a href={attachmentUrl}>Download question file</a>
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}

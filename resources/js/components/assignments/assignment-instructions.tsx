import { Card, CardContent, CardHeader, CardTitle } from '@rax-ds/ui';
import type { ReactNode } from 'react';

import { FileRow } from '@/components/file-row';
import type { Assignment } from '@/types/models';

type AssignmentInstructionsProps = {
    assignment: Assignment;
    attachmentUrl: string;
    attachmentViewUrl: string;
    fileAction?: ReactNode;
};

export function AssignmentInstructions({
    assignment,
    attachmentUrl,
    attachmentViewUrl,
    fileAction,
}: AssignmentInstructionsProps) {
    return (
        <Card padding="lg" className="gap-4">
            <CardHeader>
                <CardTitle>Instructions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 text-sm">
                <p className={assignment.description ? 'whitespace-pre-line' : 'text-muted-foreground'}>
                    {assignment.description ?? 'No written instructions.'}
                </p>
                {assignment.has_attachment && (
                    <FileRow
                        name="Question file"
                        href={attachmentUrl}
                        viewUrl={assignment.attachment_is_pdf ? attachmentViewUrl : undefined}
                        action={fileAction}
                    />
                )}
            </CardContent>
        </Card>
    );
}

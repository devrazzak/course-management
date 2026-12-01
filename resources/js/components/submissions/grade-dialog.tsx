import { useForm } from '@inertiajs/react';
import {
    Button,
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@rax-ds/ui';
import { useState, type FormEvent } from 'react';

import { TextField } from '@/components/form/text-field';
import { TextareaField } from '@/components/form/textarea-field';
import { grade } from '@/routes/teacher/submissions';
import type { Submission } from '@/types/models';

type GradeDialogProps = { studentName: string; submission: Submission; totalMarks: number };

export function GradeDialog({ studentName, submission, totalMarks }: GradeDialogProps) {
    const [open, setOpen] = useState(false);
    const form = useForm({
        marks: submission.marks === null ? '' : String(submission.marks),
        feedback: submission.feedback ?? '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(grade(submission.id), { preserveScroll: true, onSuccess: () => setOpen(false) });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="xs" aria-label={`Grade ${studentName}`}>
                    {submission.status === 'graded' ? 'Edit marks' : 'Grade'}
                </Button>
            </DialogTrigger>
            <DialogContent size="md">
                <form onSubmit={submit} className="flex flex-col gap-5">
                    <DialogHeader>
                        <DialogTitle>Grade {studentName}</DialogTitle>
                        <DialogDescription>The student cannot replace the file after grading.</DialogDescription>
                    </DialogHeader>
                    <TextField
                        id="marks"
                        label={`Marks (out of ${totalMarks})`}
                        required
                        placeholder={`e.g. ${Math.round(totalMarks * 0.8)}`}
                        type="number"
                        step="any"
                        value={form.data.marks}
                        onValueChange={value => form.setData('marks', value)}
                        error={form.errors.marks}
                    />
                    <TextareaField
                        id="feedback"
                        label="Feedback (optional)"
                        placeholder="e.g. What was done well and what to improve"
                        value={form.data.feedback}
                        onValueChange={value => form.setData('feedback', value)}
                        error={form.errors.feedback}
                    />
                    <DialogFooter>
                        <Button type="submit" size="sm" loading={form.processing}>
                            Save marks
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

import { Alert, AlertTitle, Button } from '@rax-ds/ui';

import { useSubjectParents } from '@/hooks/use-subject-parents';

import { AssignmentCards } from '@/components/assignments/assignment-cards';
import { CreateAssignmentForm } from '@/components/assignments/assignment-form';
import { BannerHeader } from '@/components/banner-header';
import { ExamSections } from '@/components/exam-sections';
import { FormDialog } from '@/components/form/form-dialog';
import { LectureCards } from '@/components/lectures/lecture-cards';
import { UploadLectureForm } from '@/components/lectures/lecture-form';
import { LectureMenu } from '@/components/lectures/lecture-menu';
import { PageTabs } from '@/components/page-tabs';
import { ArchiveButton } from '@/components/subjects/archive-button';
import { DeleteSubjectButton } from '@/components/subjects/delete-subject-button';
import { EditSubjectForm } from '@/components/subjects/subject-form';
import { download, view } from '@/routes/teacher/lectures';
import type { Assignment, Lecture, Option, Subject, UploadLimits } from '@/types/models';

type SubjectsShowProps = {
    subject: Subject;
    lectures: Lecture[];
    assignments: Assignment[];
    canDelete: boolean;
    nextLectureNumber: number;
    terms: Option[];
    exams: Option[];
    limits: { lecture: UploadLimits; assignment: UploadLimits };
};

export default function SubjectsShow({
    subject,
    lectures,
    assignments,
    canDelete,
    nextLectureNumber,
    terms,
    exams,
    limits,
}: SubjectsShowProps) {
    const parents = useSubjectParents(subject);

    return (
        <>
            <BannerHeader
                id={subject.id}
                code={subject.code}
                title={subject.title}
                person={subject.teacher_name}
                personAvatarUrl={subject.teacher_avatar_url}
                detail={`${subject.batch_name} · ${subject.semester}`}
                stats={[
                    { label: 'Lectures', value: lectures.length },
                    { label: 'Assignments', value: assignments.length },
                    { label: 'Open assignments', value: assignments.filter(({ is_closed }) => !is_closed).length },
                ]}
                parents={parents}
                actions={
                    <>
                        <ArchiveButton subject={subject} />
                        <FormDialog
                            title="Edit subject"
                            description={`Taught to ${subject.batch_name}. The batch cannot be changed.`}
                            trigger={
                                <Button variant="surface" size="sm">
                                    Edit subject
                                </Button>
                            }
                        >
                            <EditSubjectForm subject={subject} terms={terms} />
                        </FormDialog>
                        <DeleteSubjectButton
                            subject={subject}
                            canDelete={canDelete}
                            contents={{
                                lectures: lectures.length,
                                assignments: assignments.length,
                                submissions: assignments.reduce((sum, item) => sum + (item.submissions_count ?? 0), 0),
                            }}
                        />
                    </>
                }
            />
            {subject.is_archived && (
                <Alert variant="warning-subtle">
                    <AlertTitle>This subject is archived. Students do not see it.</AlertTitle>
                </Alert>
            )}

            <PageTabs
                defaultValue="lectures"
                tabs={[
                    {
                        value: 'lectures',
                        label: 'Lectures',
                        action: (
                            <FormDialog
                                title="Upload lecture"
                                description="Students of the batch can download it at once."
                                trigger={<Button size="sm">Upload lecture</Button>}
                            >
                                <UploadLectureForm
                                    subjectId={subject.id}
                                    exams={exams}
                                    nextNumber={nextLectureNumber}
                                    limits={limits.lecture}
                                />
                            </FormDialog>
                        ),
                        content: (
                            <ExamSections exams={exams} items={lectures} empty="No lectures yet. Upload the first one.">
                                {items => (
                                    <LectureCards
                                        lectures={items}
                                        downloadUrl={id => download.url(id)}
                                        viewUrl={id => view.url(id)}
                                        menu={lecture => (
                                            <LectureMenu lecture={lecture} exams={exams} limits={limits.lecture} />
                                        )}
                                    />
                                )}
                            </ExamSections>
                        ),
                    },
                    {
                        value: 'assignments',
                        label: 'Assignments',
                        action: (
                            <FormDialog
                                title="Create assignment"
                                wide
                                description="Students of the batch can see it at once."
                                trigger={<Button size="sm">Create assignment</Button>}
                            >
                                <CreateAssignmentForm subjectId={subject.id} exams={exams} limits={limits.assignment} />
                            </FormDialog>
                        ),
                        content: (
                            <ExamSections
                                exams={exams}
                                items={assignments}
                                empty="No assignments yet. Create the first one."
                            >
                                {items => <AssignmentCards assignments={items} />}
                            </ExamSections>
                        ),
                    },
                ]}
            />
        </>
    );
}

export type UserRole = 'admin' | 'teacher' | 'student';
export type UserStatus = 'pending' | 'active' | 'rejected' | 'disabled';

export type Exam = 'midterm' | 'final';

export type Option = { value: string; label: string };

export type UploadLimits = { extensions: string[]; max_mb: number };

export type Paginated<T> = {
    data: T[];
    links: { prev: string | null; next: string | null };
    meta: { current_page: number; last_page: number; total: number };
};

export type User = {
    id: number;
    name: string;
    avatar_url: string | null;
    /** Students may have no email. */
    email: string | null;
    role: UserRole;
    university_id: string | null;
    designation: string | null;
    batch_id: number | null;
    batch_name: string | null;
    status: UserStatus;
    /** Only set for a rejected teacher. */
    reject_reason: string | null;
    /** Only in the user list. */
    subjects_count?: number;
    submissions_count?: number;
    created_batches_count?: number;
    can: {
        review: boolean;
        enable: boolean;
        disable: boolean;
        reset_password: boolean;
        delete: boolean;
        update: boolean;
    };
};

export type Batch = {
    id: number;
    name: string;
    creator_name: string;
    creator_avatar_url: string | null;
    students_count?: number;
    subjects_count?: number;
};

/** Everything a batch takes with it when the admin deletes it. */
export type BatchContents = {
    students: number;
    subjects: number;
    lectures: number;
    assignments: number;
    submissions: number;
};

export type Student = {
    id: number;
    name: string;
    /** Students may have no email. */
    email: string | null;
    university_id: string;
    status: UserStatus;
};

/** A teacher in the list of the admin dashboard. */
export type TeacherLoad = {
    id: number;
    name: string;
    designation: string | null;
    subjects_count: number;
};

export type Subject = {
    id: number;
    code: string;
    title: string;
    term: string;
    year: number;
    semester: string;
    is_archived: boolean;
    batch_id: number;
    batch_name: string;
    teacher_name: string;
    teacher_avatar_url: string | null;
    lectures_count?: number;
    assignments_count?: number;
};

export type Lecture = {
    id: number;
    exam: Exam;
    lecture_no: number;
    title: string;
    description: string | null;
    is_pdf: boolean;
    created_at: string;
};

export type Assignment = {
    id: number;
    exam: Exam;
    title: string;
    description: string | null;
    has_attachment: boolean;
    attachment_is_pdf: boolean;
    /** ISO date in the Dhaka zone. */
    due_at: string;
    total_marks: number;
    allow_late: boolean;
    is_closed: boolean;
    subject_code?: string;
    subject_title?: string;
    batch_name?: string;
    submissions_count?: number;
    ungraded_count?: number;
};

export type SubmissionStatus = 'pending' | 'submitted' | 'late' | 'graded';

export type Submission = {
    id: number;
    status: SubmissionStatus;
    is_late: boolean;
    is_pdf: boolean;
    submitted_at: string;
    marks: number | null;
    feedback: string | null;
    graded_at: string | null;
};

/** An assignment in the list of one student. */
export type StudentAssignment = {
    id: number;
    exam: Exam;
    title: string;
    due_at: string;
    total_marks: number;
    is_closed: boolean;
    subject_code?: string;
    subject_title?: string;
    status: SubmissionStatus;
    marks: number | null;
};

/** A student in the submission list of a teacher. */
export type RosterEntry = {
    id: number;
    name: string;
    avatar_url: string | null;
    university_id: string;
    submission: Submission | null;
};

export type RecentSubmission = {
    id: number;
    assignment_id: number;
    assignment_title: string;
    subject_code: string;
    submitted_at: string;
    is_late: boolean;
    marks: number | null;
    total_marks: number;
};

export type SubjectReport = {
    id: number;
    code: string;
    title: string;
    batch_name: string;
    teacher_name: string;
    lectures_count: number;
    assignments_count: number;
    submissions_count: number;
    graded_count: number;
    expected_count: number;
};

export type ReportTotals = {
    subjects: number;
    lectures: number;
    assignments: number;
    submissions: number;
    graded: number;
    expected: number;
};

export type BatchSummary = {
    id: number;
    name: string;
    /** Active students. */
    students: number;
    totals: ReportTotals;
};

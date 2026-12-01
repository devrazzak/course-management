# Specification

This document is the source of truth for the domain. The university report (use case, ER, HIPO, data dictionary) is built from the same decisions, so keep the code and this file in sync.

## Roles

| Role | How the account is created | Can log in when |
| --- | --- | --- |
| Admin | Seeder, from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env` | Always (status active) |
| Teacher | Admin creates it (active at once), or the teacher registers (pending until an admin approves) | Status is `active` |
| Student | Admin creates it one by one or imports a CSV for a batch. **Students cannot self-register.** | Status is `active` |

## Hierarchy

```
Batch (e.g. Batch-67)          shared by everyone, name is unique
├── Students                   users.batch_id
└── Subject                    belongs to one batch, one teacher, one semester (term + year)
    ├── Lectures               files, newest first
    └── Assignments
        └── Submissions        one per student per assignment
```

## Database

All tables also have Laravel `created_at` / `updated_at`.

### users
| Column | Type | Notes |
| --- | --- | --- |
| id | bigint PK | |
| name | varchar(100) | |
| email | varchar(100) null | unique; required for admins and teachers, optional for students |
| password | varchar(255) | hashed |
| role | enum `admin`, `teacher`, `student` | `UserRole` |
| phone | varchar(20) null | optional, set from the profile |
| university_id | varchar(20) null | unique; student ID or teacher ID; also a login identifier |
| designation | varchar(50) null | teachers only |
| avatar_path | varchar(255) null | profile picture, private disk |
| batch_id | FK batches null | students only |
| status | enum `pending`, `active`, `rejected`, `disabled` | `UserStatus` |
| must_change_password | boolean, default false | true while the default password is in use |
| reject_reason | varchar(255) null | set when an admin rejects a teacher |

### batches
| Column | Type | Notes |
| --- | --- | --- |
| id | bigint PK | |
| name | varchar(30) | unique, always `Batch-<number>`, e.g. `Batch-67` |
| created_by | FK users | teacher or admin who created it |

### subjects
| Column | Type | Notes |
| --- | --- | --- |
| id | bigint PK | |
| batch_id | FK batches | |
| teacher_id | FK users | |
| code | varchar(20) | e.g. `CSE-4205` |
| title | varchar(100) | |
| term | enum `spring`, `summer`, `fall` | `Term` |
| year | smallint | |
| is_archived | boolean, default false | |

Unique: `(batch_id, code, term, year)`.

### lectures
| Column | Type | Notes |
| --- | --- | --- |
| id | bigint PK | |
| subject_id | FK subjects | |
| exam | enum: midterm, final | default midterm |
| lecture_no | smallint | |
| title | varchar(150) | |
| description | text null | |
| file_path | varchar(255) | private disk |

Unique: `(subject_id, lecture_no)`.

### assignments
| Column | Type | Notes |
| --- | --- | --- |
| id | bigint PK | |
| subject_id | FK subjects | teacher is known through the subject (no teacher_id here, 3NF) |
| exam | enum: midterm, final | default midterm |
| title | varchar(150) | |
| description | text null | |
| attachment_path | varchar(255) null | question file, private disk |
| due_at | datetime | |
| total_marks | smallint | |
| allow_late | boolean, default false | |

### submissions
| Column | Type | Notes |
| --- | --- | --- |
| id | bigint PK | |
| assignment_id | FK assignments | |
| student_id | FK users | |
| file_path | varchar(255) | private disk |
| submitted_at | datetime | last upload time |
| marks | decimal(5,2) null | |
| feedback | text null | |
| graded_at | datetime null | |

Unique: `(assignment_id, student_id)`.
**There is no `is_late` column.** Late = `submitted_at > assignment.due_at`, computed in the model, so extending a deadline fixes old submissions automatically.

Foreign keys use `restrictOnDelete()`. Teachers archive or keep records with history; only the admin deletes them, and `DeletionService` then removes the dependent records and their files explicitly.

## Business rules

### Accounts and login
- Login field accepts **email or university ID** plus password. A student without an email logs in with the university ID.
- Only `active` users can log in. `pending` → "waiting for admin approval"; `rejected` / `disabled` → "account is not active".
- Accounts created by the admin (single or CSV) get the **university ID as the default password** and `must_change_password = true`. Admin password reset does the same.
- While `must_change_password` is true, every page redirects to the change-password page. Saving a new password sets it to false.
- Email is required for admins and teachers and optional for students, who may also remove it from the profile. An empty email is saved as null, because the unique index allows many nulls but only one empty string.
- Teacher self-registration: name, email, university ID, designation, password → status `pending`, `must_change_password = false`.
- Admin approves (→ `active`) or rejects (→ `rejected`, with a required reason saved in `reject_reason`) pending teachers. The reason is not shown at login.
- The admin can edit a teacher or a student: name, email and university ID, plus the designation of a teacher or the batch of a student. While the default password is in use, it follows a corrected university ID. Admin accounts are not edited here.
- The admin can delete any account except the own one, so one admin always stays. See Deleting.

- Every user has a Profile page (name, email, phone, profile picture) and a separate Change password page, both in the user menu. Hovering the picture on the profile offers an upload, and the chosen file is saved at once. The picture can be added and replaced; it shows wherever a person's initials circle shows: header, profile, own dashboard, subject, batch and assignment banners and cards, submission cards and the approval list. Pictures of teachers and the admin are visible to every signed in user; the picture of a student only to the student, the admin and teachers who have a subject in their batch or got a submission from them.

### CSV student import
- Admin selects a batch and uploads a CSV with header `name,university_id` or `name,university_id,email`. With the email column, the value is still optional in every row.
- Each row is validated alone: missing name or university ID, invalid email, or an existing email / university ID → the row is skipped with a reason. Valid rows are created.
- The result shows how many were added and which rows were skipped and why.

### Batches
- Teachers and the admin can create batches. They enter only the number, 1 to 9999, after a fixed `Batch-` prefix, so a batch cannot exist twice under two spellings. A teacher sees batches they created or that contain one of their subjects.
- The subjects tab of a teacher has the same semester dropdown, Archived page and Create subject as the admin's, limited to their own subjects; a subject created there belongs to that batch and teacher.
- The batch page of a teacher opens with their own active subjects in that batch; the student list (P2.2) is the second tab. The batch list of a teacher counts the same subjects. The batch page of the admin has two tabs: the students, then the active subjects of every teacher in the batch, one semester at a time (each card opens the subject).
- A teacher can delete a batch they created that has no students and no subjects. A batch with students or any subject, archived or of another teacher, cannot be deleted by a teacher. The admin can delete any batch (see Deleting).

### Subjects
- A teacher creates a subject inside a batch with code, title, term and year. The admin can too, and also chooses the active teacher who teaches it.
- The admin can do everything a teacher can do with every subject: edit, archive, delete, lectures, assignments, deadlines, submissions and grading. The admin works from the batch page: its subjects tab has Create subject and the archived subjects of the batch. A subject or assignment then opens on the teacher pages; the teacher dashboard, batch pages and subject lists stay teacher only.
- Lists show the newest record first: subjects, lectures, assignments, batches, users and the dashboard lists. Student lists are always in university ID order: inside a batch, inside an assignment and in the user list, where the other users come first (newest first) and the students follow. The one exception is the work a teacher still has to mark: it comes earliest deadline first, five on the dashboard with a See all link to the Waiting for marks tab of the teacher's Assignments page.
- Pages list subjects by semester; the default is the latest semester that has subjects.
- Archived subjects are hidden from students and listed separately for the teacher.
- A teacher can delete an own subject that has no lectures and no assignments, archived or not. Any other subject can only be archived by the teacher. The admin can delete any subject (see Deleting).

### Lectures
- Teacher uploads files with a lecture number and title. Lectures can be edited or deleted (the file is deleted too).
- The teacher marks every lecture as Mid Term or Final when uploading; the subject page shows the two groups separately, Final before Mid Term.
- Students of the subject's batch can view and download them.

### Assignments and submissions
- The teacher sidebar has an Assignments page with three tabs. All lists the assignments of the teacher's active subjects in one semester, newest first, with a semester dropdown that defaults to the latest semester, as on the subjects page. Closed lists the closed assignments of that semester, newest first, with the submissions still to mark on each card. Waiting for marks lists every assignment with a submission still to mark, from any semester or subject, earliest deadline first. Each tab is paginated on its own.
- The student sidebar has an Assignments page: the assignments of every subject of the own batch (not archived) in one semester, with the same semester dropdown. What is still to submit comes first, then the submitted and closed ones, each group earliest deadline first. The student dashboard shows five assignments to submit, with a See all link to this page when there are more.
- Assignment cards that mix subjects show the subject title and code, and the batch on the teacher's lists.
- Teacher creates an assignment for the Mid Term or the Final, with title, instructions, optional attachment, deadline, total marks and the late rule.
- The teacher can replace the question file or remove it, also after students have submitted.
- **Extend deadline**: the teacher sets a new `due_at`; it must be later than the current one. Only `due_at` changes. The normal edit form has no deadline field, so this is the only way to change it.
- An assignment is "closed" when `now > due_at` and `allow_late` is false. There is no closed column.
- A teacher can delete an own assignment that has no submissions; its question file is deleted too. A teacher cannot delete an assignment with submissions; the admin can.
- A student can submit when: the subject belongs to their batch, the subject is not archived, the submission is not graded, and either `now <= due_at` or `allow_late` is true.
- Submitting again replaces the file (old file deleted) and updates `submitted_at`.
- Status shown to the student: Pending (no submission), Submitted, Late, Graded. The assignment cards word them as Not submitted, Submitted, Submitted late and Marks given.

### Grading
- Marks between 0 and `total_marks`, up to 2 decimals; feedback optional; sets `graded_at`.
- Graded submissions cannot be replaced by the student.

### Deleting
The admin deletes without restrictions; teachers keep the rules above and students delete nothing. A confirmation names what goes too. Deleting is final, and uploaded files are removed after the database commit.

| Admin deletes | Also deleted |
| --- | --- |
| Assignment | its submissions and marks |
| Subject | its lectures, assignments and submissions |
| Batch | its student accounts (with everything they submitted) and all its subjects |
| Teacher | their subjects with everything inside |
| Student | their submissions |

Batches that a deleted user created stay and pass to the admin who deletes the user.

### Input rules
Every form field shows an example placeholder where the control can have one, and every required field has a red `*` after its label.

These match the Input Controls section of the report. Maximum lengths not listed here are the column sizes.

- New password: 8–72 characters (bcrypt ignores the bytes after 72), confirmed, different from the university ID. Changing it from the profile also needs the current password.
- University ID: letters, digits and hyphen only, so it can never look like an email at login.
- Email: required for admins and teachers, optional for students; valid and unique when given.
- Designation is required for teachers.
- Phone: optional, up to 20 characters: digits, spaces and hyphens with an optional leading `+`.
- Exam of a lecture or assignment: required, Mid Term or Final.
- Year: from 2000 to next year. Lecture number: 1–999.
- Total marks: whole number 1–999 (`marks` is `decimal(5,2)`), and not below marks already given for the assignment.
- Deadline: in the future when the assignment is created.
- Editing a lecture: a new file is optional.
- Text limits: lecture description and feedback 2,000 characters, assignment description 5,000, search 100.

### Uploads (limits in `config/course.php`)
| File | Types | Max |
| --- | --- | --- |
| Lecture | pdf, ppt, pptx, doc, docx | 20 MB |
| Assignment attachment | pdf, doc, docx | 10 MB |
| Submission | pdf, doc, docx, zip | 10 MB |
| Student CSV | csv, txt | 2 MB |
| Profile picture | jpg, jpeg, png, webp | 2 MB |

Lecture files, question files and submissions can be opened in the app when they are PDF files, by the same people who may download them. Other types are only downloaded.

PHP must allow these sizes on every server: `upload_max_filesize` at least 25M and `post_max_size` at least 30M (the PHP defaults are 2M and 8M).

Stored on the private `local` disk under `lectures/{subject_id}/`, `assignments/{assignment_id}/`, `submissions/{assignment_id}/` and `avatars/{user_id}/`.

### Reports
The admin sees a card per batch for one semester, and one page per batch with its subjects; both can be exported as CSV. Archived subjects are included.
- **Submitted** = submissions out of the expected ones: one per assignment from every active student of the batch, plus those of students who later left the batch or were disabled.
- **Marked** = graded submissions out of the submitted ones.

## Authorization matrix

| Action | Admin | Teacher | Student |
| --- | --- | --- | --- |
| Manage users, approve teachers, import students | ✅ | – | – |
| Create batches | ✅ | ✅ | – |
| Manage a subject, its lectures and assignments | All subjects | Own subjects only | – |
| View or grade submissions | All subjects | Own subjects only | – |
| View subjects, lectures, assignments | – | – | Own batch, not archived |
| Submit, view own marks | – | – | Own batch, own submission |

Cross-batch or cross-teacher access must return 403 and must be covered by tests.

## Feature numbering (matches the report)

- **P1 Account**: P1.1 teacher registration, P1.2 login with email or ID / logout, P1.3 change default password at first login, P1.4 profile and password
- **P2 Batch and subject**: P2.1 create/select batch, P2.2 view batch students, P2.3 create subject, P2.4 edit/archive subject, P2.5 view subjects by semester
- **P3 Lecture**: P3.1 upload, P3.2 edit/delete, P3.3 view, P3.4 download
- **P4 Assignment and submission**: P4.1 create, P4.2 edit, P4.3 view with status, P4.4 submit/replace, P4.5 deadline check, P4.6 view submissions, P4.7 extend deadline
- **P5 Grading**: P5.1 marks, P5.2 feedback, P5.3 view marks, P5.4 dashboard summary
- **P6 Admin**: P6.1 approve/reject teachers, P6.2 add teacher/student, P6.3 CSV import, P6.4 manage users, P6.5 edit a teacher or student (with the batch), P6.6 manage batches, P6.7 reports (optional)

## Time zone

The app runs in `Asia/Dhaka` (set `APP_TIMEZONE` / `config/app.php`). All users are in Bangladesh, so deadlines are entered and shown in that zone.

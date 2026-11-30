# Decisions

Choices made where `docs/SPEC.md` was silent. One line each: decision, then reason.

- `@inertiajs/core` is a dev dependency: pnpm does not hoist it, and TypeScript needs it to type the shared page props.
- TypeScript runs side by side: `tsc` is version 7 and the `typescript` package is the version 6 API, because typescript-eslint cannot load TypeScript 7 (no JS API).
- ESLint stays on version 9: `eslint-plugin-react` does not support version 10 yet.
- ESLint and Prettier ignore Wayfinder output (`routes`, `wayfinder`) because it is generated code.
- `SubmissionStatus` is an enum next to the three named in `CLAUDE.md`: the four student statuses need one typed home.
- The users table has no `remember_token`, `email_verified_at` or password reset table: the spec has no remember-me, email verification or email reset.
- Admin credentials are read through `config('course.admin')`, so the seeder still works when the config is cached.
- `Model::shouldBeStrict()` is on outside production: lazy loading throws, so tests catch N+1 queries.
- The default Laravel example tests were removed or replaced: they tested nothing of this project.
- Wayfinder was installed in step 6 (plan: step 7) so the auth pages never had hardcoded URLs; only named routes are generated, one way to build a URL is enough.
- A user disabled while logged in is logged out on the next request (`EnsureUserIsActive`): otherwise disabling would only work after the session ends.
- Login is limited to 10 tries per minute for each login and IP, because default passwords are guessable.
- University IDs allow only letters, digits, dash and underscore, so an ID can never look like somebody's email at login.
- New passwords need at least 8 characters; at first login the new password cannot be the university ID again.
- The change-password page works only while the default password is in use; later changes go through the profile, which asks for the current password.
- `serve` is off for the local disk: files are reachable only through controller routes.
- Flash toasts are a fixed Rax DS `Alert`: Rax DS has no toast component, and this avoids another package.
- The profile page (P1.4, in no plan step) was built with step 7; a user edits their name and email, while university ID, designation and batch stay with the admin.
- 403, 404, 413 and 503 (and 500 outside debug) render one Inertia error page instead of the Laravel default.
- Status changes follow one path each (pending → active/rejected, active ↔ disabled); anything else is 403. A rejected teacher stays rejected, because the spec only allows reviewing pending teachers.
- Admin accounts cannot be disabled or reset from the users page: the admin comes from the seeder, and this avoids locking everyone out.
- Buttons are shown from `can` flags that the server computes with the policies, so React holds no authorization rules.
- Uploads are checked by file extension and size, not by guessed content: Office files are often detected as `zip`, so a content check rejects good files; every file is private and only ever sent as a download.
- The CSV must be UTF-8 and its header must match exactly (letter case is ignored); empty lines are skipped without a message.
- The import runs in one request without a queue: a batch is small, and the project needs no queue worker.
- Empty batches can be deleted by the admin or by the teacher who created them; renaming is not offered because the spec does not mention it.
- A teacher may choose any batch when creating a subject: batches are shared, and otherwise two teachers could never teach the same batch.
- Batch pages of the admin and the teacher are separate controllers and pages that share React components, as the controllers must be split by role.
- The batch of a subject cannot be changed after creation: its submissions belong to the students of that batch.
- An unknown semester in the URL falls back to the latest semester instead of an error.
- Files are stored under random names and downloaded with a readable name built from the record, because the schema has no original file name.
- Every lecture has exactly one file, as the schema has one `file_path`; several files can be uploaded as several lectures.
- The deadline is not on the assignment edit form: the spec only allows extending it, which is its own action.
- A new assignment needs a deadline in the future; an extended one only has to be later than the current one, as the spec says.
- Total marks are 1 to 999 (marks are decimal(5,2)) and cannot be lowered below marks already given.
- A question file can be replaced but not removed, to keep the form simple.

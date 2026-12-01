# Build plan

Work on the next unchecked step only. After each step: run the checks from `CLAUDE.md`, tick the box, summarize, and wait for "ok".

- [x] 1. Create the Laravel project
- [x] 2. Install Inertia, React, TypeScript and Rax DS; root template, `app.tsx`, welcome page
- [x] 3. Verify: `pnpm typecheck` passes and the welcome page shows the Rax DS button; switch `.env` to MySQL and set `APP_NAME="Course Management"`, `APP_TIMEZONE=Asia/Dhaka`
- [x] 4. Code quality: Prettier (+ import sort and Tailwind plugins), ESLint (TS, React, hooks), Pint, `.editorconfig`, scripts `format`, `lint`
- [x] 5. `config/course.php`, enums, migrations, models (relationships, casts, `is_late`), factories, seeder (admin from `.env`, demo teacher, batch, students, subject)
- [x] 6. Auth: login (email or ID), logout, change default password, teacher registration; `EnsureUserHasRole`, `EnsurePasswordIsChanged`; shared props (`auth.user`, `flash`); auth pages and layout; tests
- [x] 7. App layout with role-based sidebar, flash toasts, page header; typed route helper (Laravel Wayfinder) so React never hardcodes URLs
- [x] 8. Admin users: list with search/filter, add teacher, add student, approve/reject, enable/disable, reset password, change batch; tests
- [x] 9. Admin CSV student import with per-row results; tests
- [x] 10. Batches (teacher and admin): list, create, view students
- [x] 11. Teacher subjects: list by semester, create, edit, archive; `SubjectPolicy`; tests
- [x] 12. Teacher lectures: upload, edit, delete, private download; tests
- [x] 13. Teacher assignments: create, edit, delete without submissions, extend deadline; tests
- [x] 14. Student: subjects by semester, lectures, assignments with status, submit/replace; deadline rules; tests
- [x] 15. Teacher submissions: list submitted/missing/late, download, grade with feedback; tests
- [x] 16. Dashboards for admin, teacher and student
- [x] 17. (Optional) Reports and export
- [x] 18. Final pass: demo seed data, README setup guide, screenshots for the report
- [x] 19. View PDF files in the app (backend): inline routes for lectures, question files and submissions; `is_pdf` in the props; tests
- [x] 20. View PDF files in the app (frontend): View button and a dialog that shows the PDF
- [x] 21. Admin edits teacher and student accounts (backend): update route, `UpdateUserRequest`, default password follows a corrected ID; tests
- [x] 22. Admin edits teacher and student accounts (frontend): Edit dialog in the user list, with the batch; remove the separate Change batch action
- [x] 23. Show the batch on the assignment cards of the teacher dashboard
- [x] 24. Assignments waiting for marks: earliest deadline first, See all link from the dashboard to a paginated marking page; tests
- [x] 25. Teacher Assignments page in the sidebar: tabs All and Closed (by semester) and Waiting for marks (replaces the marking page); subject name on assignment cards; tests
- [x] 26. Student Assignments page in the sidebar: own batch by semester, to submit first; subject name on the cards; See all from the dashboard; tests

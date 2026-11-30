# Course Management System

University course project: teachers share lectures and assignments with a batch of students, students submit work, teachers grade it. Three roles: Admin, Teacher, Student.

- Domain, database schema and business rules: `docs/SPEC.md` (read it before touching models, migrations, policies or pages)
- Build order and progress: `docs/PLAN.md` (work on the next unchecked step only)

## How to work in this repo

- Work on **one step at a time**. Finish it, run the checks, summarize what changed, then stop and wait for the user to say "ok" before the next step.
- Explain things to the user in **Bangla**. Everything inside code (comments, names, commit messages, docs) is **English only**.
- Keep code simple. Write only what the feature needs: no speculative helpers, layers, options or abstractions.
- Keep files small and focused. If a file grows past ~150 lines or does two jobs, split it.
- Do not commit unless the user asks. Commit messages: one short line that makes the change clear (e.g. `Add subject archive action`).
- When a decision is not covered by this file or `docs/SPEC.md`, ask instead of guessing.
- Before finishing a step, run: `./vendor/bin/pint`, `pnpm format`, `pnpm lint`, `pnpm typecheck`, `php artisan test`.

## Stack

- Laravel 13, PHP 8.3+, MySQL
- Inertia 3 (`inertiajs/inertia-laravel`, `@inertiajs/react`), no separate API, session auth (no Sanctum)
- React 19 + TypeScript (strict), Vite, Tailwind CSS v4
- UI: `@rax-ds/ui` + `@rax-ds/tokens` (the user's own design system). Use its components first; do not copy in shadcn components. Tailwind utilities only, no custom CSS files.
- pnpm only (never npm or yarn)

## Commands

```bash
php artisan serve          # backend
pnpm dev                   # Vite dev server
php artisan migrate:fresh --seed
php artisan test
./vendor/bin/pint          # PHP formatting
pnpm format && pnpm lint && pnpm typecheck
```

## Backend architecture

Request flow: **Route → Middleware → Form Request → Controller → Service → Model**, with a **Policy** for record-level access.

| Layer | Responsibility | Must not |
| --- | --- | --- |
| Form Request (`app/Http/Requests/{Area}/`) | Validation and input shaping; one class per action (`StoreSubjectRequest`) | Contain business logic |
| Controller (`app/Http/Controllers/{Area}/`) | Authorize, call the service, return `Inertia::render()` or `redirect()->with('success', ...)` | Query the database directly or hold business rules |
| Service (`app/Services/`) | Business rules and writes; wrap multi-table writes in `DB::transaction()` | Know about HTTP, requests or Inertia |
| Policy (`app/Policies/`) | Record ownership rules (own subject, own batch, own submission) | Be skipped: every controller action on a record calls `$this->authorize()` or `Gate` |
| Model (`app/Models/`) | Relationships, casts, simple query scopes, computed attributes (e.g. `is_late`) | Contain workflows |
| Resource (`app/Http/Resources/`) | Shape the props sent to React; never send passwords or unneeded fields | – |
| Enum (`app/Enums/`) | `UserRole`, `UserStatus`, `Term` as string-backed enums with `label()` | – |

- `{Area}` is `Auth`, `Admin`, `Teacher` or `Student`. Controllers are split by role, not shared with `if ($user->role ...)` branches.
- Role access: `EnsureUserHasRole` middleware on route groups (`role:admin`, `role:teacher`, `role:student`).
- `EnsurePasswordIsChanged` middleware sends users with `must_change_password = true` to the change-password page.
- Route names follow the URL: `teacher.subjects.index`, `student.assignments.show`.
- Flash messages: `redirect()->with('success', '...')` / `->with('error', '...')`, shared to React by `HandleInertiaRequests`.
- Shared props from `HandleInertiaRequests`: `auth.user` (id, name, role, university_id, avatar_url) and `flash`.
- Configurable values (pagination size, upload limits) live in `config/course.php`, not hardcoded.
- Files go to the private `local` disk and are downloaded only through controller routes that check the policy. Never use the public disk for lectures or submissions.
- Pagination: `->paginate(config('course.pagination.per_page'))->withQueryString()`.
- Prefer `restrictOnDelete()` foreign keys. Archive or disable instead of deleting records that have history.

## Frontend architecture

```
resources/js/
├── app.tsx                 Inertia bootstrap (lazy page loading)
├── pages/                  One file per Inertia page, folders match the role and route
│   ├── auth/               login.tsx, change-password.tsx, register-teacher.tsx
│   ├── admin/              users/index.tsx, users/create.tsx ...
│   ├── teacher/            batches/, subjects/, lectures/, assignments/ ...
│   └── student/            subjects/, assignments/ ...
├── layouts/                auth-layout.tsx, app-layout.tsx (sidebar by role)
├── components/             App-level shared pieces (page-header, data-table, file-field, confirm-dialog)
├── hooks/
├── lib/                    Small utilities (date formatting)
└── types/                  models.ts (User, Batch, Subject ...), inertia.d.ts (shared props)
```

- File and folder names: kebab-case. Components: PascalCase exports.
- Inertia page names match the file path: `Inertia::render('teacher/subjects/index')` → `pages/teacher/subjects/index.tsx`.
- Forms use Inertia `useForm`; validation lives only in Laravel Form Requests (no Zod duplicate). Show `form.errors` under each field with the rax-ds `Field` components.
- Imports use the `@/` alias. Import order: packages → hooks → components → styles.
- No `any`. Type page props from `types/models.ts`.
- Do not create a component for every tiny piece; extract only when it is reused or makes a page clearly easier to read.
- Dates come from the server as ISO strings; format them in one helper in `lib/`.

## Code style

- PHP: Laravel Pint (default Laravel preset), typed properties, return types, constructor property promotion for injected services.
- TS/TSX: Prettier `printWidth: 120`, `tabWidth: 4`, `singleQuote: true`, `arrowParens: 'avoid'`; 4 spaces in JSON too.
- Code comments: English, only where the reason is not obvious from the code.

## Testing

- PHPUnit feature tests for every policy rule and main flow (login rules, submission deadline rules, cross-batch access is forbidden).
- Use factories and `RefreshDatabase`.

import type { UserRole } from '@/types/models';

const labels: Record<UserRole, string> = {
    admin: 'Admin portal',
    teacher: 'Teacher portal',
    student: 'Student portal',
};

export function RoleLabel({ role }: { role: UserRole }) {
    return (
        <span className="hidden rounded-full bg-info-subtle px-3 py-1 text-sm font-medium text-info-subtle-foreground sm:block">
            {labels[role]}
        </span>
    );
}

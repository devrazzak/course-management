import { dashboard as adminDashboard } from '@/routes/admin';
import { dashboard as studentDashboard } from '@/routes/student';
import { dashboard as teacherDashboard } from '@/routes/teacher';
import type { UserRole } from '@/types/models';

type NavigationItem = { label: string; href: string };

export const navigation: Record<UserRole, NavigationItem[]> = {
    admin: [{ label: 'Dashboard', href: adminDashboard.url() }],
    teacher: [{ label: 'Dashboard', href: teacherDashboard.url() }],
    student: [{ label: 'Dashboard', href: studentDashboard.url() }],
};

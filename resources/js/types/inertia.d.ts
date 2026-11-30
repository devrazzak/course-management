import type { UserRole } from '@/types/models';

export type AuthUser = {
    id: number;
    name: string;
    role: UserRole;
    university_id: string | null;
    avatar_url: string | null;
};

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            auth: { user: AuthUser | null };
            flash: { success: string | null; error: string | null };
        };
    }
}

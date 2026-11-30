import type { StudentAssignment } from '@/types/models';

export function isToSubmit({ status, is_closed }: StudentAssignment) {
    return status === 'pending' && !is_closed;
}

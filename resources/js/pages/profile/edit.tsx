import { PageHeader } from '@/components/page-header';
import { ProfileForm, type Profile } from '@/components/profile/profile-form';
import type { UploadLimits } from '@/types/models';

export default function ProfileEdit({ profile, photoLimits }: { profile: Profile; photoLimits: UploadLimits }) {
    return (
        <>
            <PageHeader title="Profile" />
            <div className="w-full max-w-2xl">
                <ProfileForm profile={profile} photoLimits={photoLimits} />
            </div>
        </>
    );
}

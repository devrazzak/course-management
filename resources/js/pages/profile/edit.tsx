import { PageHeader } from '@/components/page-header';
import { PasswordForm } from '@/components/profile/password-form';
import { ProfileForm } from '@/components/profile/profile-form';

type ProfileEditProps = {
    profile: { name: string; email: string | null };
};

export default function ProfileEdit({ profile }: ProfileEditProps) {
    return (
        <>
            <PageHeader title="Profile and password" />
            <div className="grid items-start gap-6 lg:grid-cols-2">
                <ProfileForm profile={profile} />
                <PasswordForm />
            </div>
        </>
    );
}

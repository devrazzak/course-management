import { PageHeader } from '@/components/page-header';
import { PasswordForm } from '@/components/profile/password-form';

export default function ProfilePassword() {
    return (
        <>
            <PageHeader title="Change password" />
            <div className="w-full max-w-2xl">
                <PasswordForm />
            </div>
        </>
    );
}

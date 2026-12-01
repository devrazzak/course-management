import { Head, Link, useForm } from '@inertiajs/react';
import { Button, FieldGroup, Heading, Text } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { PasswordField } from '@/components/form/password-field';
import { logout } from '@/routes';
import { update } from '@/routes/change-password';

export default function ChangePassword() {
    const form = useForm({ password: '', password_confirmation: '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(update(), { onError: () => form.reset() });
    };

    return (
        <>
            <Head title="Change password" />
            <div className="flex flex-col gap-1">
                <Heading as="h1" size="2xl">
                    Choose a new password
                </Heading>
                <Text size="sm" color="muted">
                    You are using the default password. Set your own password to continue.
                </Text>
            </div>

            <form onSubmit={submit}>
                <FieldGroup>
                    <PasswordField
                        id="password"
                        label="New password"
                        required
                        placeholder="At least 8 characters"
                        autoComplete="new-password"
                        value={form.data.password}
                        onValueChange={value => form.setData('password', value)}
                        error={form.errors.password}
                    />
                    <PasswordField
                        id="password_confirmation"
                        label="Confirm new password"
                        required
                        placeholder="Repeat new password"
                        autoComplete="new-password"
                        value={form.data.password_confirmation}
                        onValueChange={value => form.setData('password_confirmation', value)}
                        error={form.errors.password_confirmation}
                    />
                    <Button type="submit" size="sm" loading={form.processing}>
                        Save password
                    </Button>
                </FieldGroup>
            </form>

            <Button asChild variant="link" size="sm" className="self-start">
                <Link href={logout()}>Log out</Link>
            </Button>
        </>
    );
}

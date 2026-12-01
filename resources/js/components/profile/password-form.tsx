import { useForm } from '@inertiajs/react';
import { Button, Card, CardContent, FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { PasswordField } from '@/components/form/password-field';
import { update } from '@/routes/profile/password';

export function PasswordForm() {
    const form = useForm({ current_password: '', password: '', password_confirmation: '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(update(), { preserveScroll: true, onFinish: () => form.reset() });
    };

    return (
        <Card padding="lg">
            <CardContent>
                <form onSubmit={submit}>
                    <FieldGroup>
                        <PasswordField
                            id="current_password"
                            label="Current password"
                            required
                            placeholder="Enter your current password"
                            autoComplete="current-password"
                            value={form.data.current_password}
                            onValueChange={value => form.setData('current_password', value)}
                            error={form.errors.current_password}
                        />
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
                        <Button type="submit" size="sm" className="self-start" loading={form.processing}>
                            Change password
                        </Button>
                    </FieldGroup>
                </form>
            </CardContent>
        </Card>
    );
}

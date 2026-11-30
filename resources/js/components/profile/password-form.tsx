import { useForm } from '@inertiajs/react';
import { Button, Card, CardContent, CardHeader, CardTitle, FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { TextField } from '@/components/form/text-field';
import { update } from '@/routes/profile/password';

export function PasswordForm() {
    const form = useForm({ current_password: '', password: '', password_confirmation: '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(update(), { preserveScroll: true, onFinish: () => form.reset() });
    };

    return (
        <Card padding="lg">
            <CardHeader>
                <CardTitle>Change password</CardTitle>
            </CardHeader>
            <CardContent className="pt-5">
                <form onSubmit={submit}>
                    <FieldGroup>
                        <TextField
                            id="current_password"
                            label="Current password"
                            type="password"
                            autoComplete="current-password"
                            value={form.data.current_password}
                            onValueChange={value => form.setData('current_password', value)}
                            error={form.errors.current_password}
                        />
                        <TextField
                            id="password"
                            label="New password"
                            type="password"
                            autoComplete="new-password"
                            hint="8 to 72 characters, not your university ID."
                            value={form.data.password}
                            onValueChange={value => form.setData('password', value)}
                            error={form.errors.password}
                        />
                        <TextField
                            id="password_confirmation"
                            label="Confirm new password"
                            type="password"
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

import { useForm, usePage } from '@inertiajs/react';
import { Button, Card, CardContent, CardHeader, CardTitle, FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { TextField } from '@/components/form/text-field';
import { update } from '@/routes/profile';

export function ProfileForm({ profile }: { profile: { name: string; email: string | null } }) {
    const { user } = usePage().props.auth;
    const form = useForm({ name: profile.name, email: profile.email ?? '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(update(), { preserveScroll: true });
    };

    return (
        <Card padding="lg">
            <CardHeader>
                <CardTitle>Profile</CardTitle>
            </CardHeader>
            <CardContent className="pt-5">
                <form onSubmit={submit}>
                    <FieldGroup>
                        <TextField
                            id="name"
                            label="Full name"
                            autoComplete="name"
                            value={form.data.name}
                            onValueChange={value => form.setData('name', value)}
                            error={form.errors.name}
                        />
                        <TextField
                            id="email"
                            label={user?.role === 'student' ? 'Email (optional)' : 'Email'}
                            type="email"
                            autoComplete="email"
                            value={form.data.email}
                            onValueChange={value => form.setData('email', value)}
                            error={form.errors.email}
                        />
                        <Button type="submit" size="sm" className="self-start" loading={form.processing}>
                            Save profile
                        </Button>
                    </FieldGroup>
                </form>
            </CardContent>
        </Card>
    );
}

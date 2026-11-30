import { Head, Link, useForm } from '@inertiajs/react';
import { Button, FieldGroup, Heading, Text } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { TextField } from '@/components/form/text-field';
import { register } from '@/routes';
import { store } from '@/routes/login';

export default function Login() {
    const form = useForm({ login: '', password: '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(store(), { onFinish: () => form.reset('password') });
    };

    return (
        <>
            <Head title="Log in" />
            <Heading as="h2" size="xl">
                Log in
            </Heading>

            <form onSubmit={submit}>
                <FieldGroup>
                    <TextField
                        id="login"
                        label="Email or university ID"
                        autoComplete="username"
                        autoFocus
                        value={form.data.login}
                        onValueChange={value => form.setData('login', value)}
                        error={form.errors.login}
                    />
                    <TextField
                        id="password"
                        label="Password"
                        type="password"
                        autoComplete="current-password"
                        value={form.data.password}
                        onValueChange={value => form.setData('password', value)}
                        error={form.errors.password}
                    />
                    <Button type="submit" size="sm" loading={form.processing}>
                        Log in
                    </Button>
                </FieldGroup>
            </form>

            <Text size="sm" color="muted">
                Are you a teacher without an account?{' '}
                <Button asChild variant="link" size="sm">
                    <Link href={register()}>Register</Link>
                </Button>
            </Text>
        </>
    );
}

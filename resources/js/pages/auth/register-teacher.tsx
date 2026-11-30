import { Head, Link, useForm } from '@inertiajs/react';
import { Button, FieldGroup, Heading, Text } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { TextField } from '@/components/form/text-field';
import { login } from '@/routes';
import { store } from '@/routes/register';

export default function RegisterTeacher() {
    const form = useForm({
        name: '',
        email: '',
        university_id: '',
        designation: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(store(), { onFinish: () => form.reset('password', 'password_confirmation') });
    };

    return (
        <>
            <Head title="Teacher registration" />
            <div className="flex flex-col gap-1">
                <Heading as="h2" size="xl">
                    Teacher registration
                </Heading>
                <Text size="sm" color="muted">
                    An admin reviews every registration. Student accounts are created by the admin.
                </Text>
            </div>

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
                        label="Email"
                        type="email"
                        autoComplete="email"
                        value={form.data.email}
                        onValueChange={value => form.setData('email', value)}
                        error={form.errors.email}
                    />
                    <TextField
                        id="university_id"
                        label="University ID"
                        value={form.data.university_id}
                        onValueChange={value => form.setData('university_id', value)}
                        error={form.errors.university_id}
                    />
                    <TextField
                        id="designation"
                        label="Designation"
                        placeholder="Lecturer"
                        value={form.data.designation}
                        onValueChange={value => form.setData('designation', value)}
                        error={form.errors.designation}
                    />
                    <TextField
                        id="password"
                        label="Password"
                        type="password"
                        autoComplete="new-password"
                        hint="8 to 72 characters, not your university ID."
                        value={form.data.password}
                        onValueChange={value => form.setData('password', value)}
                        error={form.errors.password}
                    />
                    <TextField
                        id="password_confirmation"
                        label="Confirm password"
                        type="password"
                        autoComplete="new-password"
                        value={form.data.password_confirmation}
                        onValueChange={value => form.setData('password_confirmation', value)}
                        error={form.errors.password_confirmation}
                    />
                    <Button type="submit" size="sm" loading={form.processing}>
                        Register
                    </Button>
                </FieldGroup>
            </form>

            <Text size="sm" color="muted">
                Already registered?{' '}
                <Button asChild variant="link" size="sm">
                    <Link href={login()}>Log in</Link>
                </Button>
            </Text>
        </>
    );
}

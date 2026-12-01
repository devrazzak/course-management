import { Head, Link, useForm } from '@inertiajs/react';
import { Button, FieldGroup, Heading, Text } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { PasswordField } from '@/components/form/password-field';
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
                <Heading as="h1" size="2xl">
                    Teacher registration
                </Heading>
                <Text size="sm" color="muted">
                    An admin reviews every registration
                </Text>
            </div>

            <form onSubmit={submit}>
                <FieldGroup>
                    <div className="grid items-start gap-x-4 gap-y-5 sm:grid-cols-2">
                        <TextField
                            id="name"
                            label="Full name"
                            required
                            placeholder="e.g. Rahim Uddin"
                            autoComplete="name"
                            value={form.data.name}
                            onValueChange={value => form.setData('name', value)}
                            error={form.errors.name}
                        />
                        <TextField
                            id="email"
                            label="Email"
                            required
                            placeholder="e.g. name@example.com"
                            type="email"
                            autoComplete="email"
                            value={form.data.email}
                            onValueChange={value => form.setData('email', value)}
                            error={form.errors.email}
                        />
                        <TextField
                            id="university_id"
                            label="Teacher ID"
                            required
                            placeholder="e.g. T-1001"
                            value={form.data.university_id}
                            onValueChange={value => form.setData('university_id', value)}
                            error={form.errors.university_id}
                        />
                        <TextField
                            id="designation"
                            label="Designation"
                            required
                            placeholder="e.g. Lecturer"
                            value={form.data.designation}
                            onValueChange={value => form.setData('designation', value)}
                            error={form.errors.designation}
                        />
                        <PasswordField
                            id="password"
                            label="Password"
                            required
                            placeholder="At least 8 characters"
                            autoComplete="new-password"
                            value={form.data.password}
                            onValueChange={value => form.setData('password', value)}
                            error={form.errors.password}
                        />
                        <PasswordField
                            id="password_confirmation"
                            label="Confirm password"
                            required
                            placeholder="Repeat password"
                            autoComplete="new-password"
                            value={form.data.password_confirmation}
                            onValueChange={value => form.setData('password_confirmation', value)}
                            error={form.errors.password_confirmation}
                        />
                    </div>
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

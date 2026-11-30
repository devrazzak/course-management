import { Link, useForm } from '@inertiajs/react';
import { Button, FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { TextField } from '@/components/form/text-field';
import { PageHeader } from '@/components/page-header';
import { store } from '@/routes/admin/teachers';
import { index } from '@/routes/admin/users';

export default function TeachersCreate() {
    const form = useForm({ name: '', email: '', university_id: '', designation: '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(store());
    };

    return (
        <>
            <PageHeader
                title="Add teacher"
                description="The account is active at once. The default password is the university ID."
                parents={[{ label: 'Users', href: index.url() }]}
            />
            <form onSubmit={submit} className="max-w-xl">
                <FieldGroup>
                    <TextField
                        id="name"
                        label="Full name"
                        value={form.data.name}
                        onValueChange={value => form.setData('name', value)}
                        error={form.errors.name}
                    />
                    <TextField
                        id="email"
                        label="Email"
                        type="email"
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
                    <div className="flex gap-2">
                        <Button type="submit" size="sm" loading={form.processing}>
                            Add teacher
                        </Button>
                        <Button asChild variant="surface" size="sm">
                            <Link href={index()}>Cancel</Link>
                        </Button>
                    </div>
                </FieldGroup>
            </form>
        </>
    );
}

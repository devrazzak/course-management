import { Link, useForm } from '@inertiajs/react';
import { Button, FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { SelectField } from '@/components/form/select-field';
import { TextField } from '@/components/form/text-field';
import { PageHeader } from '@/components/page-header';
import { store } from '@/routes/admin/students';
import { index } from '@/routes/admin/users';
import type { Option } from '@/types/models';

export default function StudentsCreate({ batches }: { batches: Option[] }) {
    const form = useForm({ name: '', email: '', university_id: '', batch_id: '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(store());
    };

    return (
        <>
            <PageHeader
                title="Add student"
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
                    <SelectField
                        id="batch_id"
                        label="Batch"
                        placeholder="Select a batch"
                        options={batches}
                        value={form.data.batch_id}
                        onValueChange={value => form.setData('batch_id', value)}
                        error={form.errors.batch_id}
                    />
                    <div className="flex gap-2">
                        <Button type="submit" size="sm" loading={form.processing}>
                            Add student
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

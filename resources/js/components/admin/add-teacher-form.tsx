import { useForm } from '@inertiajs/react';

import { DialogForm } from '@/components/form/dialog-form';
import { TextField } from '@/components/form/text-field';
import { dialogVisit } from '@/lib/visit';
import { store } from '@/routes/admin/teachers';

export function AddTeacherForm() {
    const form = useForm({ name: '', email: '', university_id: '', designation: '' });

    return (
        <DialogForm
            submitLabel="Add teacher"
            processing={form.processing}
            onSubmit={() => form.submit(store(), dialogVisit)}
        >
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
        </DialogForm>
    );
}

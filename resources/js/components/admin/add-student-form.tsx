import { useForm } from '@inertiajs/react';

import { DialogForm } from '@/components/form/dialog-form';
import { SelectField } from '@/components/form/select-field';
import { TextField } from '@/components/form/text-field';
import { dialogVisit } from '@/lib/visit';
import { store } from '@/routes/admin/students';
import type { Option } from '@/types/models';

export function AddStudentForm({ batches }: { batches: Option[] }) {
    const form = useForm({ name: '', email: '', university_id: '', batch_id: '' });

    return (
        <DialogForm
            submitLabel="Add student"
            processing={form.processing}
            onSubmit={() => form.submit(store(), dialogVisit)}
        >
            <TextField
                id="name"
                label="Full name"
                required
                placeholder="e.g. Rahim Uddin"
                value={form.data.name}
                onValueChange={value => form.setData('name', value)}
                error={form.errors.name}
            />
            <TextField
                id="email"
                label="Email (optional)"
                placeholder="e.g. name@example.com"
                type="email"
                value={form.data.email}
                onValueChange={value => form.setData('email', value)}
                error={form.errors.email}
            />
            <TextField
                id="university_id"
                label="University ID"
                required
                placeholder="e.g. 2023100001"
                value={form.data.university_id}
                onValueChange={value => form.setData('university_id', value)}
                error={form.errors.university_id}
            />
            <SelectField
                id="batch_id"
                label="Batch"
                required
                placeholder="Select a batch"
                options={batches}
                value={form.data.batch_id}
                onValueChange={value => form.setData('batch_id', value)}
                error={form.errors.batch_id}
            />
        </DialogForm>
    );
}

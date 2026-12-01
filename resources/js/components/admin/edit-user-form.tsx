import { useForm } from '@inertiajs/react';

import { DialogForm } from '@/components/form/dialog-form';
import { SelectField } from '@/components/form/select-field';
import { TextField } from '@/components/form/text-field';
import { dialogVisit } from '@/lib/visit';
import { update } from '@/routes/admin/users';
import type { Option, User } from '@/types/models';

type EditUserFormProps = { user: User; batches: Option[]; onSaved: () => void };

/** Teachers have a designation and students a batch; the server ignores the field the role does not have. */
export function EditUserForm({ user, batches, onSaved }: EditUserFormProps) {
    const isStudent = user.role === 'student';
    const form = useForm({
        name: user.name,
        email: user.email ?? '',
        university_id: user.university_id ?? '',
        designation: user.designation ?? '',
        batch_id: String(user.batch_id ?? ''),
    });

    return (
        <DialogForm
            submitLabel="Save"
            processing={form.processing}
            onSubmit={() => form.submit(update(user.id), { ...dialogVisit, onSuccess: onSaved })}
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
                label={isStudent ? 'Email (optional)' : 'Email'}
                required={!isStudent}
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
                placeholder={isStudent ? 'e.g. 2023100001' : 'e.g. T-1001'}
                value={form.data.university_id}
                onValueChange={value => form.setData('university_id', value)}
                error={form.errors.university_id}
            />
            {isStudent ? (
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
            ) : (
                <TextField
                    id="designation"
                    label="Designation"
                    required
                    placeholder="e.g. Lecturer"
                    value={form.data.designation}
                    onValueChange={value => form.setData('designation', value)}
                    error={form.errors.designation}
                />
            )}
        </DialogForm>
    );
}

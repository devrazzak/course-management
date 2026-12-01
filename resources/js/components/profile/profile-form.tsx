import { useForm, usePage } from '@inertiajs/react';
import { Button, Card, CardContent, FieldGroup } from '@rax-ds/ui';
import type { FormEvent } from 'react';

import { TextField } from '@/components/form/text-field';
import { PhotoUpload } from '@/components/profile/photo-upload';
import { update } from '@/routes/profile';
import type { UploadLimits } from '@/types/models';

export type Profile = { name: string; email: string | null; phone: string | null };

export function ProfileForm({ profile, photoLimits }: { profile: Profile; photoLimits: UploadLimits }) {
    const { user } = usePage().props.auth;
    const form = useForm({
        name: profile.name,
        email: profile.email ?? '',
        phone: profile.phone ?? '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(update(), { preserveScroll: true });
    };

    return (
        <Card padding="lg">
            <CardContent>
                <div className="flex flex-col items-center gap-1 pb-6 text-center">
                    <PhotoUpload limits={photoLimits} />
                    <p className="text-lg font-semibold">{user?.name}</p>
                    <p className="text-sm text-muted-foreground">{user?.university_id}</p>
                </div>
                <form onSubmit={submit}>
                    <FieldGroup>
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
                            label={user?.role === 'student' ? 'Email (optional)' : 'Email'}
                            required={user?.role !== 'student'}
                            placeholder="e.g. name@example.com"
                            type="email"
                            autoComplete="email"
                            value={form.data.email}
                            onValueChange={value => form.setData('email', value)}
                            error={form.errors.email}
                        />
                        <TextField
                            id="phone"
                            label="Phone number (optional)"
                            placeholder="e.g. 01712345678"
                            type="tel"
                            autoComplete="tel"
                            value={form.data.phone}
                            onValueChange={value => form.setData('phone', value)}
                            error={form.errors.phone}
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

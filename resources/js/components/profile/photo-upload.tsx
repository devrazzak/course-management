import { useForm, usePage } from '@inertiajs/react';
import { cn, FieldError } from '@rax-ds/ui';
import { useRef, type ChangeEvent } from 'react';

import { CameraIcon } from '@/components/icons';
import { PersonAvatar } from '@/components/person-avatar';
import { update } from '@/routes/profile/photo';
import type { UploadLimits } from '@/types/models';

/** The own picture. Hovering it offers a new one, which is uploaded as soon as it is chosen. */
export function PhotoUpload({ limits }: { limits: UploadLimits }) {
    const { user } = usePage().props.auth;
    const input = useRef<HTMLInputElement>(null);
    const form = useForm({ photo: null as File | null });
    const label = user?.avatar_url ? 'Change picture' : 'Upload picture';

    const choose = (event: ChangeEvent<HTMLInputElement>) => {
        const photo = event.target.files?.[0];
        // Emptied, so choosing the same file again after an error still counts as a change
        event.target.value = '';

        if (photo) {
            form.transform(() => ({ photo }));
            form.post(update.url(), { preserveScroll: true });
        }
    };

    return (
        <div className="flex flex-col items-center gap-2">
            <button
                type="button"
                aria-label={label}
                disabled={form.processing}
                onClick={() => input.current?.click()}
                className="group relative size-28 cursor-pointer rounded-full disabled:cursor-wait"
            >
                <PersonAvatar name={user?.name ?? ''} src={user?.avatar_url} className="size-28 text-3xl" />
                <span
                    className={cn(
                        'absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-full bg-black/60 px-2 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100',
                        form.processing && 'opacity-100',
                    )}
                >
                    <CameraIcon />
                    {form.processing ? 'Uploading…' : label}
                </span>
                {/* Touch screens have no hover, so the camera is always there to tap */}
                <span className="absolute right-0 bottom-0 flex size-8 items-center justify-center rounded-full border-2 border-card bg-primary text-primary-foreground">
                    <CameraIcon />
                </span>
            </button>
            <input
                ref={input}
                type="file"
                className="hidden"
                accept={limits.extensions.map(extension => `.${extension}`).join(',')}
                onChange={choose}
            />
            <p className="text-sm text-muted-foreground">
                {limits.extensions.join(', ')}, up to {limits.max_mb} MB
            </p>
            <FieldError>{form.errors.photo}</FieldError>
        </div>
    );
}

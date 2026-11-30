import { createInertiaApp } from '@inertiajs/react';
import type { ComponentType } from 'react';

import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import { appName } from '@/lib/app-name';
import { hidePointerFocusRing } from '@/lib/pointer-focus';

type PageModule = { default: ComponentType };

// Lazy glob: each page becomes its own chunk and loads only when visited
const pages = import.meta.glob<PageModule>('./pages/**/*.tsx');

hidePointerFocusRing();

createInertiaApp({
    title: title => (title ? `${title} | ${appName}` : appName),
    strictMode: true,
    resolve: async name => {
        const page = pages[`./pages/${name}.tsx`];

        if (!page) {
            throw new Error(`Inertia page not found: ${name}`);
        }

        return (await page()).default;
    },
    layout: name => {
        if (name === 'error') {
            return null;
        }

        return name.startsWith('auth/') ? AuthLayout : AppLayout;
    },
    progress: {
        color: 'var(--rax-color-primary)',
    },
});

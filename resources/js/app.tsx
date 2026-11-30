import { createInertiaApp } from '@inertiajs/react';
import type { ComponentType } from 'react';

type PageModule = { default: ComponentType };

const appName = import.meta.env.VITE_APP_NAME || 'Course Management';

// Lazy glob: each page becomes its own chunk and loads only when visited
const pages = import.meta.glob<PageModule>('./pages/**/*.tsx');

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
    progress: {
        color: 'var(--rax-color-primary)',
    },
});

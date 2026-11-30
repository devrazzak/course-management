import { createInertiaApp } from '@inertiajs/react';
import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';

type PageModule = { default: ComponentType };

const appName = import.meta.env.VITE_APP_NAME || 'Course Management';

// Lazy glob: each page becomes its own chunk and loads only when visited
const pages = import.meta.glob<PageModule>('./pages/**/*.tsx');

createInertiaApp({
    title: title => (title ? `${title} | ${appName}` : appName),
    resolve: name => {
        const page = pages[`./pages/${name}.tsx`];

        if (!page) {
            throw new Error(`Inertia page not found: ${name}`);
        }

        return page();
    },
    setup({ el, App, props }) {
        if (el) {
            createRoot(el).render(<App {...props} />);
        }
    },
    progress: {
        color: 'var(--rax-color-primary)',
    },
});

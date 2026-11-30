import type { ReactNode } from 'react';

// Rax DS does not export its icons
function Icon({ children }: { children: ReactNode }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4.5"
            aria-hidden="true"
        >
            {children}
        </svg>
    );
}

export function DownloadIcon() {
    return (
        <Icon>
            <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
        </Icon>
    );
}

export function UploadIcon() {
    return (
        <Icon>
            <path d="M12 16V5m-5 5 5-5 5 5M5 20h14" />
        </Icon>
    );
}

export function DocumentIcon() {
    return (
        <Icon>
            <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />
        </Icon>
    );
}

export function TaskIcon() {
    return (
        <Icon>
            <path d="M8 5H5v16h14V5h-3M8 3h8v4H8zM9 14l2 2 4-4" />
        </Icon>
    );
}

export function MoreIcon() {
    return (
        <Icon>
            <path d="M12 5h.01M12 12h.01M12 19h.01" strokeWidth={3} />
        </Icon>
    );
}

export function EyeIcon() {
    return (
        <Icon>
            <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
        </Icon>
    );
}

export function EyeOffIcon() {
    return (
        <Icon>
            <path d="M3 3l18 18M10 5.700A10 10 0 0 1 12 5.500c6.500 0 10 6.500 10 6.500a17 17 0 0 1-3.200 3.900M6.500 7.500A16 16 0 0 0 2 12s3.500 6.500 10 6.500a10 10 0 0 0 4.500-1" />
        </Icon>
    );
}

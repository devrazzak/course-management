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

export function CameraIcon() {
    return (
        <Icon>
            <path d="M4 8h3l2-3h6l2 3h3v11H4zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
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

export function DashboardIcon() {
    return (
        <Icon>
            <path d="M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z" />
        </Icon>
    );
}

export function SubjectIcon() {
    return (
        <Icon>
            <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11" />
        </Icon>
    );
}

export function BatchIcon() {
    return (
        <Icon>
            <path d="M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.200 2.700 3.500 5.500" />
        </Icon>
    );
}

export function UsersIcon() {
    return (
        <Icon>
            <path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c1-4 4-6 8-6s7 2 8 6" />
        </Icon>
    );
}

export function ReportIcon() {
    return (
        <Icon>
            <path d="M4 20h16M7 16v-5M12 16V5M17 16V9" />
        </Icon>
    );
}

export function ChevronDownIcon() {
    return (
        <Icon>
            <path d="M6 9l6 6 6-6" />
        </Icon>
    );
}

export function StudentIcon() {
    return (
        <Icon>
            <path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5" />
        </Icon>
    );
}

export function BanIcon() {
    return (
        <Icon>
            <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M5.600 5.600l12.800 12.800" />
        </Icon>
    );
}

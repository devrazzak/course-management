// A flat classroom drawn with Rax DS colors
const skin = 'fill-(--rax-color-yellow-700)';
const wood = 'fill-(--rax-color-yellow-950)';
const hair = 'fill-(--rax-color-neutral-900)';
const navy = 'fill-(--rax-color-blue-950)';

export function AuthIllustration({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 520 640" preserveAspectRatio="xMidYMax meet" aria-hidden="true" className={className}>
            <rect width="520" height="640" className="fill-info-subtle" />
            <rect y="440" width="520" height="200" className="fill-(--rax-color-blue-400)" />
            <Board />
            <Clock />
            <Teacher />
            <Desk x={30} y={470} width={150} />
            <Desk x={210} y={470} width={150} />
            <Student x={104} y={416} scale={0.82} shirt="fill-secondary" />
            <Student x={286} y={416} scale={0.82} shirt="fill-primary" />
            <Desk x={-40} y={556} width={200} />
            <Desk x={185} y={556} width={190} />
            <Desk x={400} y={556} width={190} />
            <Student x={70} y={506} scale={1.1} shirt="fill-(--rax-color-blue-600)" />
            <Student x={280} y={506} scale={1.1} shirt={navy} />
            <Student x={458} y={506} scale={1.1} shirt="fill-primary-hover" />
        </svg>
    );
}

function Board() {
    return (
        <g>
            <rect x="40" y="110" width="330" height="214" rx="8" className={wood} />
            <rect x="50" y="120" width="310" height="194" rx="3" className={navy} />
            <g className="fill-none stroke-white" strokeWidth="3" strokeLinecap="round" opacity="0.85">
                <rect x="76" y="156" width="80" height="46" />
                <rect x="214" y="156" width="80" height="46" />
                <path d="M156 179h58M116 202v46h138v-46M86 172h44M86 186h30M224 172h44M224 186h30" />
                <circle cx="185" cy="266" r="18" />
            </g>
            <rect x="120" y="324" width="170" height="8" rx="3" className="fill-(--rax-color-neutral-200)" />
            <rect x="146" y="318" width="26" height="6" rx="3" className="fill-white" />
            <rect x="182" y="318" width="16" height="6" rx="3" className="fill-(--rax-color-red-500)" />
        </g>
    );
}

function Clock() {
    return (
        <g fill="none" strokeWidth="5" strokeLinecap="round">
            <circle cx="446" cy="150" r="36" className="fill-card stroke-(--rax-color-blue-950)" />
            <path d="M446 150v-22M446 150l15 9" className="stroke-primary" />
        </g>
    );
}

function Teacher() {
    return (
        <g transform="translate(424 318)">
            <path d="M-26 66L-74 24" className="stroke-primary" strokeWidth="18" strokeLinecap="round" />
            <path
                d="M-84 14l-34-26"
                className="stroke-(--rax-color-neutral-800)"
                strokeWidth="4"
                strokeLinecap="round"
            />
            <circle cx="-80" cy="18" r="10" className={skin} />
            <rect x="-30" y="148" width="26" height="46" className={navy} />
            <rect x="4" y="148" width="26" height="46" className={navy} />
            <path d="M-30 150V70c0-26 12-38 30-38s30 12 30 38v80z" className="fill-primary" />
            <rect x="-8" y="20" width="16" height="18" className={skin} />
            <circle cy="4" r="24" className={skin} />
            <path d="M-25 2a25 25 0 0 1 50 0c-8-11-40-13-50 0z" className={hair} />
        </g>
    );
}

function Desk({ x, y, width }: { x: number; y: number; width: number }) {
    return (
        <g>
            <rect x={x} y={y} width={width} height="14" rx="5" className={wood} />
            <rect x={x} y={y + 14} width={width} height="80" className="fill-(--rax-color-neutral-200)" />
        </g>
    );
}

/** Seen from behind. */
function Student({ x, y, scale, shirt }: { x: number; y: number; scale: number; shirt: string }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <path d="M-44 130V92c0-40 18-58 44-58s44 18 44 58v38z" className={shirt} />
            <rect x="-9" y="18" width="18" height="24" rx="8" className={skin} />
            <circle r="26" className={hair} />
        </g>
    );
}

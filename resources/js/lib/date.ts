// Every user is in Bangladesh, so dates ignore the zone of the browser
const timeZone = 'Asia/Dhaka';

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone });
const dateTimeFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone });

export function formatDate(iso: string) {
    return dateFormat.format(new Date(iso));
}

export function formatDateTime(iso: string) {
    return dateTimeFormat.format(new Date(iso));
}

/** Value of a datetime-local input. The server already sends the date in the Dhaka zone. */
export function toDateTimeInput(iso: string) {
    return iso.slice(0, 16);
}

/** The current date in Dhaka, such as Monday 30 November. */
export function today() {
    const now = new Date();
    const label = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone });

    return { day: now.toLocaleDateString('en-GB', { day: 'numeric', timeZone }), label: label.format(now) };
}

/** How far the deadline is, in Dhaka days. */
export function dueIn(iso: string) {
    if (new Date(iso) < new Date()) {
        return 'Overdue';
    }

    const days = Math.round((dayStart(new Date(iso)) - dayStart(new Date())) / 86_400_000);

    return days === 0 ? 'Due today' : days === 1 ? 'Due tomorrow' : `Due in ${days} days`;
}

function dayStart(date: Date) {
    return Date.parse(date.toLocaleDateString('en-CA', { timeZone }));
}

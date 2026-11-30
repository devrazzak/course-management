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

/** Day and short month, such as 27 and Nov, for a date tile. */
export function dateParts(iso: string) {
    const [day, month] = dateFormat.format(new Date(iso)).split(' ');

    return { day, month };
}

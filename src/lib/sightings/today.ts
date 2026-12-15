import 'server-only';

export function getToday() {
    // The API compares calendar dates in the server's local time zone.
    return new Date().toLocaleDateString('sv-SE');
}

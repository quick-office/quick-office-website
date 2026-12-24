/** Turns a date such as 2026-12-22 into 22 December 2026. */
export const formatDate = (date: string | Date) =>
    new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

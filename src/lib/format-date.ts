/** Turns a date such as 2026-12-22 into 22 December 2026, or into Bangla. */
export const formatDate = (date: string | Date, lang: 'en' | 'bn' = 'en') =>
    new Date(date).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    });

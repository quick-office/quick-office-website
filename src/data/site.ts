const APP_URL = 'https://app.quick-office.com';

export const site = {
    name: 'Quick Office',
    title: 'Quick Office | Accounts, stock and sales in one place',
    description:
        'Voucher-based accounting with invoicing, purchasing, inventory and assets built in. Daily work creates the vouchers. Try every feature free for 30 days.',
    registerUrl: `${APP_URL}/register`,
    loginUrl: `${APP_URL}/login`,

    /** Leave a value empty and the footer hides it. */
    contact: {
        email: '',
        phone: '',
        whatsapp: '',
        address: '',
    },
    legal: {
        termsUrl: '',
        privacyUrl: '',
    },
};

export type TNavLink = { label: string; href: string };

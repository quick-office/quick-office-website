const APP_URL = 'https://app.quick-office.com';

export const site = {
    name: 'Quick Office',
    title: 'Quick Office | Accounts, stock and sales in one place',
    description:
        'Financial management software for growing businesses, with accounting, invoicing, purchasing, inventory and assets in one place. Try every feature free for 30 days.',
    registerUrl: `${APP_URL}/register`,
    loginUrl: `${APP_URL}/login`,

    /** Leave a value empty and the live site hides it. */
    contact: {
        email: '',
        phone: '',
        whatsapp: '',
        address: '',
        hours: '',
    },
    business: {
        legalName: '',
        tradeLicence: '',
        bin: '',
        dbid: '',
    },

    /** Set to true after the lawyer approves the text in src/content/legal. Until then each policy shows a draft notice. */
    policiesApproved: false,
};

export type TNavLink = { label: string; href: string };

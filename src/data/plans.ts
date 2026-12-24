export type TPlan = {
    name: string;
    /** Monthly price in Taka. Keep in step with SubscriptionPlan.php in the application. */
    price: number;
    /** `null` means unlimited. */
    userLimit: number | null;
    description: string;
    recommended?: boolean;
};

export const plans: TPlan[] = [
    { name: 'Basic', price: 1999, userLimit: 3, description: 'For small teams getting organised.' },
    {
        name: 'Professional',
        price: 4999,
        userLimit: 10,
        description: 'For growing companies with several departments.',
        recommended: true,
    },
    { name: 'Enterprise', price: 9999, userLimit: null, description: 'For larger teams with no user limit.' },
];

export const includedInEveryPlan = [
    'Accounts, vouchers and cost centers',
    'Invoices with VAT',
    'Supplier bills and payments',
    'Stock across multiple stores',
    'Asset register and allocations',
    'Financial and sales reports',
    'Permissions and activity logs',
    'PDF and Excel export',
];

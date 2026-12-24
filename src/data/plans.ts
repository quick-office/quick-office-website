export type TPlan = {
    /** Sent to the application as `?plan=`. Matches the values in SubscriptionPlan.php. */
    id: 'basic' | 'professional' | 'enterprise';
    name: string;
    /** Monthly price in Taka. Keep in step with SubscriptionPlan.php in the application. */
    price: number;
    /** `null` means unlimited. */
    userLimit: number | null;
    description: string;
    recommended?: boolean;
};

export const plans: TPlan[] = [
    { id: 'basic', name: 'Basic', price: 1999, userLimit: 3, description: 'For small teams getting organised.' },
    {
        id: 'professional',
        name: 'Professional',
        price: 4999,
        userLimit: 10,
        description: 'For growing companies with several departments.',
        recommended: true,
    },
    {
        id: 'enterprise',
        name: 'Enterprise',
        price: 9999,
        userLimit: null,
        description: 'For larger teams with no user limit.',
    },
];

export const includedInEveryPlan = [
    'Vouchers, accounts and cost centers',
    'Invoices with VAT',
    'Supplier bills and payments',
    'Stock across multiple stores',
    'Asset register and allocations',
    'Financial and sales reports',
    'Permissions and activity logs',
    'PDF and Excel export',
];

import type { TTableScreen } from './screens';

import { customerDueScreen, invoicesScreen, supplierPaymentsScreen, transfersScreen } from './screens';

export type TAudience = {
    id: 'trading' | 'services' | 'retail' | 'teams';
    label: string;
    problem: string;
    answer: string;
    modules: string[];
    screen: TTableScreen;
};

export const audiences: TAudience[] = [
    {
        id: 'trading',
        label: 'Trading and distribution',
        problem: 'Goods go out faster than the money comes in.',
        answer: 'See which customers owe you, how much, and how many days each amount is overdue.',
        modules: ['Inventory', 'Sales & Invoicing', 'Customer Due report'],
        screen: customerDueScreen,
    },
    {
        id: 'services',
        label: 'Services and agencies',
        problem: 'Monthly billing takes too long and invoices get missed.',
        answer: 'Create invoices with VAT on your own letterhead and record each payment against them.',
        modules: ['Sales & Invoicing', 'Cost centers', 'Profit & Loss'],
        screen: invoicesScreen,
    },
    {
        id: 'retail',
        label: 'Retail and multi-store',
        problem: 'One store runs out while another has too much.',
        answer: 'Move stock between stores and keep a balance for each product in each place.',
        modules: ['Stores', 'Product transfers', 'Stock Ledger'],
        screen: transfersScreen,
    },
    {
        id: 'teams',
        label: 'Growing teams',
        problem: 'More people means more bills, payments and handovers.',
        answer: 'Give each person access to their own work, and keep supplier payments in one shared record.',
        modules: ['Permissions', 'Procurement & Payment', 'Assets'],
        screen: supplierPaymentsScreen,
    },
];

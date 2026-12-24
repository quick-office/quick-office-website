import type { ImageMetadata } from 'astro';

import assetAllocationsImage from '@/assets/screens/08-asset-allocations.png';
import customerDueImage from '@/assets/screens/05-customer-due.png';
import invoicesImage from '@/assets/screens/06-invoices.png';
import productTransfersImage from '@/assets/screens/07-product-transfers.png';

export type TAudience = {
    id: 'trading' | 'services' | 'retail' | 'teams';
    label: string;
    problem: string;
    answer: string;
    modules: string[];
    image: ImageMetadata;
    alt: string;
};

export const audiences: TAudience[] = [
    {
        id: 'trading',
        label: 'Trading and distribution',
        problem: 'Goods go out faster than the money comes in.',
        answer: 'See which customers owe you, how much, and how many days each amount is overdue.',
        modules: ['Inventory', 'Sales & Invoicing', 'Customer Due report'],
        image: customerDueImage,
        alt: 'Customer Due report showing what each customer owes by days overdue',
    },
    {
        id: 'services',
        label: 'Services and agencies',
        problem: 'Monthly billing takes too long and invoices get missed.',
        answer: 'Create invoices with VAT on your own letterhead and record each payment against them.',
        modules: ['Sales & Invoicing', 'Cost centers', 'Profit & Loss'],
        image: invoicesImage,
        alt: 'Invoices list with totals, VAT, due dates and payment status',
    },
    {
        id: 'retail',
        label: 'Retail and multi-store',
        problem: 'One store runs out while another has too much.',
        answer: 'Move stock between stores and keep a balance for each product in each place.',
        modules: ['Stores', 'Product transfers', 'Stock Ledger'],
        image: productTransfersImage,
        alt: 'Product transfers list showing goods moved from the warehouse to the main store',
    },
    {
        id: 'teams',
        label: 'Growing teams',
        problem: 'More people means more access, equipment and handovers.',
        answer: 'Give each person access to their own work, and see who holds each laptop, vehicle or chair.',
        modules: ['Permissions', 'Assets', 'Activity logs'],
        image: assetAllocationsImage,
        alt: 'Asset allocations list showing which person or department holds each asset',
    },
];

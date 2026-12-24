import type { ImageMetadata } from 'astro';

import invoiceImage from '@/assets/screens/02-invoice.png';
import stockLedgerImage from '@/assets/screens/03-stock-ledger.png';
import profitLossImage from '@/assets/screens/04-profit-loss.png';
import customerDueImage from '@/assets/screens/05-customer-due.png';
import invoicesImage from '@/assets/screens/06-invoices.png';
import productTransfersImage from '@/assets/screens/07-product-transfers.png';
import assetAllocationsImage from '@/assets/screens/08-asset-allocations.png';
import permissionsImage from '@/assets/screens/09-permissions.png';
import inventorySummaryImage from '@/assets/screens/10-inventory-summary.png';
import supplierPaymentsImage from '@/assets/screens/11-supplier-payments.png';
import deliveryChallanImage from '@/assets/screens/17-delivery-challan.png';

export type TScreen = { image: ImageMetadata; title: string; alt: string };

export type TAudience = {
    id: 'trading' | 'services' | 'retail' | 'teams';
    label: string;
    problem: string;
    answer: string;
    modules: string[];
    /** Up to three screens. The first one is shown large to begin with. */
    screens: TScreen[];
};

export const audiences: TAudience[] = [
    {
        id: 'trading',
        label: 'Trading and distribution',
        problem: 'Goods go out faster than the money comes in.',
        answer: 'See which customers owe you, how much, and how many days each amount is overdue.',
        modules: ['Inventory', 'Sales & Invoicing', 'Customer Due report'],
        screens: [
            {
                image: customerDueImage,
                title: 'Customer Due',
                alt: 'Customer Due report showing what each customer owes by days overdue',
            },
            {
                image: deliveryChallanImage,
                title: 'Delivery Challan',
                alt: 'Delivery challan with the customer, delivered items and quantities',
            },
            {
                image: stockLedgerImage,
                title: 'Stock Ledger',
                alt: 'Stock Ledger listing each stock movement with its running balance',
            },
        ],
    },
    {
        id: 'services',
        label: 'Services and agencies',
        problem: 'Monthly billing takes too long and invoices get missed.',
        answer: 'Create invoices with VAT on your own letterhead and record each payment against them.',
        modules: ['Sales & Invoicing', 'Cost centers', 'Profit & Loss'],
        screens: [
            {
                image: invoicesImage,
                title: 'Invoices',
                alt: 'Invoices list with totals, VAT, due dates and payment status',
            },
            {
                image: invoiceImage,
                title: 'Invoice Details',
                alt: 'Invoice on the company letterhead with customer and invoice details',
            },
            {
                image: profitLossImage,
                title: 'Profit & Loss',
                alt: 'Profit and loss statement showing revenue, expenses and net profit',
            },
        ],
    },
    {
        id: 'retail',
        label: 'Retail and multi-store',
        problem: 'One store runs out while another has too much.',
        answer: 'Move stock between stores and keep a balance for each product in each place.',
        modules: ['Stores', 'Product transfers', 'Stock Ledger'],
        screens: [
            {
                image: productTransfersImage,
                title: 'Product Transfers',
                alt: 'Product transfers list showing goods moved from the warehouse to the main store',
            },
            {
                image: inventorySummaryImage,
                title: 'Inventory Summary',
                alt: 'Inventory summary showing stock value, low stock and units in each store',
            },
        ],
    },
    {
        id: 'teams',
        label: 'Growing teams',
        problem: 'More people means more access, equipment and handovers.',
        answer: 'Give each person access to their own work, and see who holds each laptop, vehicle or chair.',
        modules: ['Permissions', 'Assets', 'Procurement & Payment'],
        screens: [
            {
                image: assetAllocationsImage,
                title: 'Asset Allocations',
                alt: 'Asset allocations list showing which person or department holds each asset',
            },
            {
                image: permissionsImage,
                title: 'Permissions',
                alt: 'Permissions page showing which modules a team member can use',
            },
            {
                image: supplierPaymentsImage,
                title: 'Supplier Payments',
                alt: 'Supplier payments list with dates, suppliers and amounts paid',
            },
        ],
    },
];

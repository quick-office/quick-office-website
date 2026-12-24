/** Sample rows for the product previews. Column names match the application's own screens. */
export type TColumn = {
    label: string;
    align?: 'right';
    /** Hidden on narrow previews. */
    wide?: boolean;
};

export type TTableScreen = {
    title: string;
    description: string;
    /** Header tint, matching the section's color in the application. */
    tint: string;
    columns: TColumn[];
    rows: string[][];
};

export const customerDueScreen: TTableScreen = {
    title: 'Customer Due',
    description: 'Customer receivables by days overdue',
    tint: 'bg-pink-50',
    columns: [
        { label: 'Customer Name' },
        { label: 'Not Yet Due', align: 'right', wide: true },
        { label: '1-30 Days', align: 'right' },
        { label: '31-60 Days', align: 'right', wide: true },
        { label: 'Total Due', align: 'right' },
    ],
    rows: [
        ['Meghna Traders', '180,000.00', '64,500.00', '0.00', '244,500.00'],
        ['Northline Foods', '92,000.00', '0.00', '38,000.00', '130,000.00'],
        ['Padma Textiles', '215,000.00', '48,250.00', '0.00', '263,250.00'],
        ['Sonali Print House', '0.00', '27,800.00', '15,400.00', '43,200.00'],
        ['Greenfield Agro', '110,000.00', '0.00', '0.00', '110,000.00'],
    ],
};

export const invoicesScreen: TTableScreen = {
    title: 'Invoices',
    description: 'All sales invoices',
    tint: 'bg-cyan-50',
    columns: [
        { label: 'Invoice No.' },
        { label: 'Customer Name', wide: true },
        { label: 'VAT Amt.', align: 'right', wide: true },
        { label: 'Receivable', align: 'right' },
        { label: 'PMT?', align: 'right' },
    ],
    rows: [
        ['INV-0052', 'Padma Textiles', '2,250.00', '47,250.00', 'Due'],
        ['INV-0051', 'Northline Foods', '3,000.00', '63,000.00', 'Paid'],
        ['INV-0050', 'Meghna Traders', '1,750.00', '36,750.00', 'Paid'],
        ['INV-0049', 'Greenfield Agro', '4,000.00', '84,000.00', 'Due'],
        ['INV-0048', 'Meghna Traders', '108,750.00', '833,750.00', 'Paid'],
    ],
};

export const transfersScreen: TTableScreen = {
    title: 'Product Transfers',
    description: 'Stock moved between stores',
    tint: 'bg-yellow-50',
    columns: [
        { label: 'Transfer No.' },
        { label: 'Transfer Date', wide: true },
        { label: 'From Store' },
        { label: 'To Store' },
        { label: 'Products', align: 'right', wide: true },
    ],
    rows: [
        ['PT-2026-000019', '20 Dec 2026', 'Main Store', 'Uttara', '6'],
        ['PT-2026-000018', '17 Dec 2026', 'Main Store', 'Dhanmondi', '4'],
        ['PT-2026-000017', '12 Dec 2026', 'Uttara', 'Dhanmondi', '2'],
        ['PT-2026-000016', '08 Dec 2026', 'Factory', 'Main Store', '11'],
        ['PT-2026-000015', '03 Dec 2026', 'Main Store', 'Uttara', '5'],
    ],
};

export const supplierPaymentsScreen: TTableScreen = {
    title: 'Supplier Payments',
    description: 'Payments made to suppliers',
    tint: 'bg-red-50',
    columns: [
        { label: 'Payment No' },
        { label: 'Payment Date', wide: true },
        { label: 'Supplier Name' },
        { label: 'Total Paid', align: 'right' },
    ],
    rows: [
        ['PMT-0034', '21 Dec 2026', 'Delta Computers', '320,000.00'],
        ['PMT-0033', '18 Dec 2026', 'City Office Supplies', '18,450.00'],
        ['PMT-0032', '14 Dec 2026', 'Rupsha Logistics', '42,000.00'],
        ['PMT-0031', '09 Dec 2026', 'Prime Furniture', '96,500.00'],
        ['PMT-0030', '05 Dec 2026', 'Delta Computers', '185,000.00'],
    ],
};

export const stockLedgerScreen: TTableScreen = {
    title: 'Stock Ledger',
    description: 'Product transactions by store',
    tint: 'bg-yellow-50',
    columns: [
        { label: 'Date', wide: true },
        { label: 'Type' },
        { label: 'Store' },
        { label: 'In', align: 'right' },
        { label: 'Out', align: 'right' },
        { label: 'Balance', align: 'right' },
    ],
    rows: [
        ['02 Dec 2026', 'Receive', 'Main Store', '40', '', '40'],
        ['03 Dec 2026', 'Transfer', 'Main Store', '', '12', '28'],
        ['03 Dec 2026', 'Transfer', 'Uttara', '12', '', '12'],
        ['09 Dec 2026', 'Sales', 'Uttara', '', '5', '7'],
        ['15 Dec 2026', 'Sales', 'Main Store', '', '10', '18'],
        ['18 Dec 2026', 'Office Use', 'Main Store', '', '2', '16'],
    ],
};

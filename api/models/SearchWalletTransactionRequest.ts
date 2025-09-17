/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchWalletTransactionRequest = (PaginationFilter & {
    walletId?: number | null;
    transactionDate?: string | null;
    transactionDateId?: number | null;
    transactionType?: number | null;
    amount?: number | null;
    description?: string | null;
    subscriptionId?: number | null;
    orderId?: number | null;
});


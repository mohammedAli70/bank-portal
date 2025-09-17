/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchPaymentTransactionRequest = (PaginationFilter & {
    search?: string | null;
    orderId?: number | null;
    subscriptionId?: number | null;
    paymentProviderId?: number | null;
    customerId?: number | null;
    agentId?: number | null;
    branchId?: number | null;
    paymentProviderTransactionId?: string | null;
    note?: string | null;
    amount?: number | null;
    paymentDate?: string | null;
    paymentDateId?: number | null;
    status?: number | null;
    fromDate?: string | null;
    toDate?: string | null;
    createdBy?: string | null;
    lastModifiedBy?: string | null;
});


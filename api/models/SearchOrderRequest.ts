/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchOrderRequest = (PaginationFilter & {
    type?: number | null;
    paymentCode?: number | null;
    search?: string | null;
    code?: number | null;
    customerId?: number | null;
    customerTypeId?: number | null;
    agentId?: number | null;
    branchId?: number | null;
    orderDate?: string | null;
    orderDateId?: number | null;
    status?: number | null;
    subscriptionBundleId?: number | null;
    productId?: number | null;
    terminalId?: number | null;
    terminalKit?: string | null;
    createdBy?: string | null;
    lastModifiedBy?: string | null;
    fromDate?: string | null;
    toDate?: string | null;
});


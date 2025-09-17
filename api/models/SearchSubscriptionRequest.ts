/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchSubscriptionRequest = (PaginationFilter & {
    search?: string | null;
    subscriptionBundleId?: number | null;
    customerId?: number | null;
    terminalId?: number | null;
    startDate?: string | null;
    startDateId?: number | null;
    endDate?: string | null;
    endDateId?: number | null;
    renewalDate?: string | null;
    renewalDateId?: number | null;
    renewalType?: number | null;
    status?: number | null;
    branchId?: number | null;
    agentId?: number | null;
    createdBy?: string | null;
    lastModifiedBy?: string | null;
});


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchWalletRequest = (PaginationFilter & {
    customerId?: number | null;
    agentId?: number | null;
    paymentProviderId?: number | null;
    ownerType?: number | null;
    balance?: number | null;
});


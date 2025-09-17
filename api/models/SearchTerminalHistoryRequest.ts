/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchTerminalHistoryRequest = (PaginationFilter & {
    search?: string | null;
    terminalId?: number | null;
    fromDate?: string | null;
    totDate?: string | null;
    eventType?: number | null;
    customerId?: number | null;
    fromBranchId?: number | null;
    fromWarehouseId?: number | null;
    fromAgentId?: number | null;
    toBranchId?: number | null;
    toWarehouseId?: number | null;
    toAgentId?: number | null;
    note?: string | null;
});


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchStockRequest = (PaginationFilter & {
    search?: string | null;
    dateId?: number | null;
    terminalId?: number | null;
    productId?: number | null;
    warehouseId?: number | null;
    branchId?: number | null;
    agentId?: number | null;
    qty?: number | null;
    cost?: number | null;
    costAverage?: number | null;
});


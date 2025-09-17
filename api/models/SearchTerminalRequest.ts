/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchTerminalRequest = (PaginationFilter & {
    search?: string | null;
    branchId?: number | null;
    agentId?: number | null;
    productId?: number | null;
    kitSerialNumber?: string | null;
    dishSerialNumber?: string | null;
    refe?: string | null;
    note?: string | null;
    purchaseDate?: string | null;
    status?: number | null;
    showOnlyAvailableTerminals?: boolean;
    createdBy?: string | null;
    lastModifiedBy?: string | null;
});


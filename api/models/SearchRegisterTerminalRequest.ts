/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchRegisterTerminalRequest = (PaginationFilter & {
    search?: string | null;
    customerId?: number | null;
    customerTypeId?: number | null;
    kitSerialNumber?: string | null;
    dishSerialNumber?: string | null;
});


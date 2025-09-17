/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
import type { QuotationRequestStatus } from './QuotationRequestStatus';
export type SearchQuotationRequest = (PaginationFilter & {
    code?: number | null;
    customerName?: string | null;
    customerPhone?: string | null;
    status?: QuotationRequestStatus | null;
    requestDate?: string | null;
    fromDate?: string | null;
    toDate?: string | null;
    search?: string | null;
});


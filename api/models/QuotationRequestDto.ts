/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { QuotationRequestItemDto } from './QuotationRequestItemDto';
import type { QuotationRequestStatus } from './QuotationRequestStatus';
export type QuotationRequestDto = {
    id?: number;
    code?: number;
    customerName?: string;
    customerPhone?: string;
    requestDate?: string;
    totalAmount?: number | null;
    status?: QuotationRequestStatus;
    notes?: string | null;
    items?: Array<QuotationRequestItemDto>;
};


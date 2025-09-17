/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { QuotationRequestStatus } from './QuotationRequestStatus';
import type { UpdateQuotationRequestItemDto } from './UpdateQuotationRequestItemDto';
export type UpdateQuotationRequestDto = {
    customerName?: string;
    customerPhone?: string;
    requestDate?: string;
    status?: QuotationRequestStatus;
    notes?: string | null;
    items?: Array<UpdateQuotationRequestItemDto>;
};


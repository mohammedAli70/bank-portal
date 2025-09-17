/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateQuotationRequestItemDto } from './CreateQuotationRequestItemDto';
export type CreateQuotationRequestDto = {
    code?: number;
    customerName?: string;
    customerPhone?: string;
    requestDate?: string;
    notes?: string | null;
    items?: Array<CreateQuotationRequestItemDto>;
};


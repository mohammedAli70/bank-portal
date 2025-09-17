/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiError } from './ApiError';
import type { QuotationRequestDto } from './QuotationRequestDto';
export type ApiResponseOfQuotationRequestDto = {
    success?: boolean;
    data?: QuotationRequestDto | null;
    message?: string | null;
    error?: ApiError | null;
};


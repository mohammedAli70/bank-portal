/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiError } from './ApiError';
import type { CheckPaymentResponse } from './CheckPaymentResponse';
export type ApiResponseOfCheckPaymentResponse = {
    success?: boolean;
    data?: CheckPaymentResponse | null;
    message?: string | null;
    error?: ApiError | null;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiError } from './ApiError';
import type { OrderResponse } from './OrderResponse';
export type ApiResponseOfOrderResponse = {
    success?: boolean;
    data?: OrderResponse | null;
    message?: string | null;
    error?: ApiError | null;
};


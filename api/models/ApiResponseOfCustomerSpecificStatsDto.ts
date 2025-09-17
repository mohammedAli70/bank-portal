/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiError } from './ApiError';
import type { CustomerSpecificStatsDto } from './CustomerSpecificStatsDto';
export type ApiResponseOfCustomerSpecificStatsDto = {
    success?: boolean;
    data?: CustomerSpecificStatsDto | null;
    message?: string | null;
    error?: ApiError | null;
};


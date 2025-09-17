/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOfCustomerSpecificStatsDto } from '../models/ApiResponseOfCustomerSpecificStatsDto';
import type { ErrorResult } from '../models/ErrorResult';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomerDashboardService {
    /**
     * Get statistics for a specific customer.
     * @param customerId
     * @returns ApiResponseOfCustomerSpecificStatsDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerDashboardGetCustomerStatistics(
        customerId: number,
    ): CancelablePromise<ApiResponseOfCustomerSpecificStatsDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customerdashboard/customer-statistics/{customerId}',
            path: {
                'customerId': customerId,
            },
        });
    }
}

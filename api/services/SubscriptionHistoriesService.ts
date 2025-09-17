/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateSubscriptionHistoryRequest } from '../models/CreateSubscriptionHistoryRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportSubscriptionHistoryRequest } from '../models/ExportSubscriptionHistoryRequest';
import type { PaginationResponseOfSubscriptionHistoryDto } from '../models/PaginationResponseOfSubscriptionHistoryDto';
import type { SearchSubscriptionHistoryRequest } from '../models/SearchSubscriptionHistoryRequest';
import type { SubscriptionHistoryDto } from '../models/SubscriptionHistoryDto';
import type { UpdateSubscriptionHistoryRequest } from '../models/UpdateSubscriptionHistoryRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SubscriptionHistoriesService {
    /**
     * Search SubscriptionHistory using available filters.
     * @param requestBody
     * @returns PaginationResponseOfSubscriptionHistoryDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionHistoriesSearch(
        requestBody: SearchSubscriptionHistoryRequest,
    ): CancelablePromise<PaginationResponseOfSubscriptionHistoryDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptionhistories/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get SubscriptionHistory via dapper.
     * @param id
     * @returns SubscriptionHistoryDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionHistoriesGetDapper(
        id?: number,
    ): CancelablePromise<SubscriptionHistoryDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/subscriptionhistories/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new SubscriptionHistory.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionHistoriesCreate(
        requestBody: CreateSubscriptionHistoryRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptionhistories',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Update a SubscriptionHistory.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionHistoriesUpdate(
        id: number,
        requestBody: UpdateSubscriptionHistoryRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/subscriptionhistories/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a SubscriptionHistory.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionHistoriesDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/subscriptionhistories/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Export a SubscriptionHistory.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static subscriptionHistoriesExport(
        requestBody: ExportSubscriptionHistoryRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptionhistories/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

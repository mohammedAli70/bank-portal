/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateSubscriptionBundleRequest } from '../models/CreateSubscriptionBundleRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportSubscriptionBundleRequest } from '../models/ExportSubscriptionBundleRequest';
import type { PaginationResponseOfSubscriptionBundleDto } from '../models/PaginationResponseOfSubscriptionBundleDto';
import type { SearchSubscriptionBundleRequest } from '../models/SearchSubscriptionBundleRequest';
import type { SubscriptionBundleDto } from '../models/SubscriptionBundleDto';
import type { UpdateSubscriptionBundleRequest } from '../models/UpdateSubscriptionBundleRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SubscriptionBundlesService {
    /**
     * Search SubscriptionBundle using available filters.
     * @param requestBody
     * @returns PaginationResponseOfSubscriptionBundleDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionBundlesSearch(
        requestBody: SearchSubscriptionBundleRequest,
    ): CancelablePromise<PaginationResponseOfSubscriptionBundleDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptionbundles/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get SubscriptionBundle details.
     * @param id
     * @returns SubscriptionBundleDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionBundlesGet(
        id: number,
    ): CancelablePromise<SubscriptionBundleDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/subscriptionbundles/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a SubscriptionBundle.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionBundlesUpdate(
        id: number,
        requestBody: UpdateSubscriptionBundleRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/subscriptionbundles/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a SubscriptionBundle.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionBundlesDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/subscriptionbundles/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get SubscriptionBundle via dapper.
     * @param id
     * @returns SubscriptionBundleDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionBundlesGetDapper(
        id?: number,
    ): CancelablePromise<SubscriptionBundleDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/subscriptionbundles/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new SubscriptionBundle.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionBundlesCreate(
        requestBody: CreateSubscriptionBundleRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptionbundles',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a SubscriptionBundle.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static subscriptionBundlesExport(
        requestBody: ExportSubscriptionBundleRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptionbundles/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

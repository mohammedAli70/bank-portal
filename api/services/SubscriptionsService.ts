/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOfBoolean } from '../models/ApiResponseOfBoolean';
import type { ApiResponseOfGetSubscriptoinDetailsResponse } from '../models/ApiResponseOfGetSubscriptoinDetailsResponse';
import type { ApiResponseOfServiceLineDataUsageForBillingCyclesPaginated } from '../models/ApiResponseOfServiceLineDataUsageForBillingCyclesPaginated';
import type { ApiResponseOfSubscriptionDto } from '../models/ApiResponseOfSubscriptionDto';
import type { CreateSubscriptionRequest } from '../models/CreateSubscriptionRequest';
import type { DeactivateSubscriptionRequest } from '../models/DeactivateSubscriptionRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportSubscriptionRequest } from '../models/ExportSubscriptionRequest';
import type { GetBillingCycleRequest } from '../models/GetBillingCycleRequest';
import type { PaginationResponseOfSubscriptionDto } from '../models/PaginationResponseOfSubscriptionDto';
import type { ResumeSubscriptionRequest } from '../models/ResumeSubscriptionRequest';
import type { SearchSubscriptionRequest } from '../models/SearchSubscriptionRequest';
import type { SetPublicIpRequest } from '../models/SetPublicIpRequest';
import type { SubscriptionDto } from '../models/SubscriptionDto';
import type { UpdateSubscriptionNicknameRequest } from '../models/UpdateSubscriptionNicknameRequest';
import type { UpdateSubscriptionRequest } from '../models/UpdateSubscriptionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class SubscriptionsService {
    /**
     * Search Subscription using available filters.
     * @param requestBody
     * @returns PaginationResponseOfSubscriptionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionsSearch(
        requestBody: SearchSubscriptionRequest,
    ): CancelablePromise<PaginationResponseOfSubscriptionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptions/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get Subscription details.
     * @param id
     * @returns ApiResponseOfSubscriptionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionsGet(
        id: number,
    ): CancelablePromise<ApiResponseOfSubscriptionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/subscriptions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a Subscription.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionsUpdate(
        id: number,
        requestBody: UpdateSubscriptionRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/subscriptions/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a Subscription.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/subscriptions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get Subscription via dapper.
     * @param id
     * @returns SubscriptionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionsGetDapper(
        id?: number,
    ): CancelablePromise<SubscriptionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/subscriptions/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Get subscription details from Starlink API.
     * @param id
     * @returns ApiResponseOfGetSubscriptoinDetailsResponse
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionsGetStarlinkSubscriptionDetails(
        id: number,
    ): CancelablePromise<ApiResponseOfGetSubscriptoinDetailsResponse | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/subscriptions/starlink-subscription-details/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Create a new Subscription.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionsCreate(
        requestBody: CreateSubscriptionRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a Subscription.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static subscriptionsExport(
        requestBody: ExportSubscriptionRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptions/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Deactivate a Subscription.
     * @param requestBody
     * @returns boolean
     * @throws ApiError
     */
    public static subscriptionsDeactivate(
        requestBody: DeactivateSubscriptionRequest,
    ): CancelablePromise<boolean> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptions/deactivate',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * AutoDeactivateExpiredSubscription
     * @returns boolean
     * @throws ApiError
     */
    public static subscriptionsAutoDeactivateExpiredSubscription(): CancelablePromise<boolean> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptions/autodeactivateexpiredsubscription',
        });
    }
    /**
     * Resume a Subscription.
     * @param requestBody
     * @returns boolean
     * @throws ApiError
     */
    public static subscriptionsResume(
        requestBody: ResumeSubscriptionRequest,
    ): CancelablePromise<boolean> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptions/resume',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Update the nickname of a subscription in Starlink.
     * @param requestBody
     * @returns ApiResponseOfBoolean
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionsUpdateNickname(
        requestBody: UpdateSubscriptionNicknameRequest,
    ): CancelablePromise<ApiResponseOfBoolean | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/subscriptions/update-nickname',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get billing cycle data with filters.
     * @param requestBody
     * @returns ApiResponseOfServiceLineDataUsageForBillingCyclesPaginated
     * @returns ErrorResult
     * @throws ApiError
     */
    public static subscriptionsGetBillingCycle(
        requestBody: GetBillingCycleRequest,
    ): CancelablePromise<ApiResponseOfServiceLineDataUsageForBillingCyclesPaginated | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptions/billing-cycle',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Set Public IP for a Subscription.
     * @param requestBody
     * @returns ApiResponseOfBoolean
     * @throws ApiError
     */
    public static subscriptionsSetPublicIp(
        requestBody: SetPublicIpRequest,
    ): CancelablePromise<ApiResponseOfBoolean> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/subscriptions/set-public-ip',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

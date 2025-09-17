/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ChangeApiKeyResponse } from '../models/ChangeApiKeyResponse';
import type { CreatePaymentProviderRequest } from '../models/CreatePaymentProviderRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportPaymentProviderRequest } from '../models/ExportPaymentProviderRequest';
import type { PaginationResponseOfPaymentProviderDto } from '../models/PaginationResponseOfPaymentProviderDto';
import type { PaymentProviderDto } from '../models/PaymentProviderDto';
import type { SearchPaymentProviderRequest } from '../models/SearchPaymentProviderRequest';
import type { UpdatePaymentProviderRequest } from '../models/UpdatePaymentProviderRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PaymentProvidersService {
    /**
     * Search PaymentProvider using available filters.
     * @param requestBody
     * @returns PaginationResponseOfPaymentProviderDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentProvidersSearch(
        requestBody: SearchPaymentProviderRequest,
    ): CancelablePromise<PaginationResponseOfPaymentProviderDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/paymentproviders/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * change PaymentProvider apikey.
     * @param id
     * @returns ChangeApiKeyResponse
     * @throws ApiError
     */
    public static paymentProvidersChangeApiKey(
        id?: number,
    ): CancelablePromise<ChangeApiKeyResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/paymentproviders/change',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Get PaymentProviders details.
     * @param id
     * @returns PaymentProviderDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentProvidersGet(
        id: number,
    ): CancelablePromise<PaymentProviderDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/paymentproviders/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a PaymentProvider.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentProvidersUpdate(
        id: number,
        requestBody: UpdatePaymentProviderRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/paymentproviders/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a PaymentProvider.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentProvidersDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/paymentproviders/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get PaymentProvider via dapper.
     * @param id
     * @returns PaymentProviderDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentProvidersGetDapper(
        id?: number,
    ): CancelablePromise<PaymentProviderDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/paymentproviders/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new PaymentProvider.
     * @param requestBody
     * @returns ChangeApiKeyResponse
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentProvidersCreate(
        requestBody: CreatePaymentProviderRequest,
    ): CancelablePromise<ChangeApiKeyResponse | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/paymentproviders',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a PaymentProvider.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static paymentProvidersExport(
        requestBody: ExportPaymentProviderRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/paymentproviders/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

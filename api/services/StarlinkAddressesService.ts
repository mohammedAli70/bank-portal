/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddressResponsePaginatedServiceResponse } from '../models/AddressResponsePaginatedServiceResponse';
import type { AddressResponseServiceResponse } from '../models/AddressResponseServiceResponse';
import type { ApiResponseOfString } from '../models/ApiResponseOfString';
import type { CheckAddressCapacityRequest } from '../models/CheckAddressCapacityRequest';
import type { CheckAddressCapacityResponse } from '../models/CheckAddressCapacityResponse';
import type { CreateStarlinkAddressRequest } from '../models/CreateStarlinkAddressRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportStarlinkAddressRequest } from '../models/ExportStarlinkAddressRequest';
import type { SearchStarlinkAddressRequest } from '../models/SearchStarlinkAddressRequest';
import type { UpdateStarlinkAddressRequest } from '../models/UpdateStarlinkAddressRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class StarlinkAddressesService {
    /**
     * Search StarlinkAddresses using available filters.
     * @param requestBody
     * @returns AddressResponsePaginatedServiceResponse
     * @returns ErrorResult
     * @throws ApiError
     */
    public static starlinkAddressesSearch(
        requestBody: SearchStarlinkAddressRequest,
    ): CancelablePromise<AddressResponsePaginatedServiceResponse | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/starlinkaddresses/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get StarlinkAddress details.
     * @param id
     * @returns AddressResponseServiceResponse
     * @returns ErrorResult
     * @throws ApiError
     */
    public static starlinkAddressesGet(
        id: string,
    ): CancelablePromise<AddressResponseServiceResponse | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/starlinkaddresses/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * @param id
     * @param requestBody
     * @returns boolean
     * @returns ErrorResult
     * @throws ApiError
     */
    public static starlinkAddressesUpdate(
        id: string,
        requestBody: UpdateStarlinkAddressRequest,
    ): CancelablePromise<boolean | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/starlinkaddresses/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Create a new StarlinkAddress.
     * @param requestBody
     * @returns ApiResponseOfString
     * @returns ErrorResult
     * @throws ApiError
     */
    public static starlinkAddressesCreate(
        requestBody: CreateStarlinkAddressRequest,
    ): CancelablePromise<ApiResponseOfString | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/starlinkaddresses',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Check Starlink network capacity for a specific address.
     * @param requestBody
     * @returns CheckAddressCapacityResponse
     * @throws ApiError
     */
    public static starlinkAddressesCheckCapacity(
        requestBody: CheckAddressCapacityRequest,
    ): CancelablePromise<CheckAddressCapacityResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/starlinkaddresses/check-capacity',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a StarlinkAddresses.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static starlinkAddressesExport(
        requestBody: ExportStarlinkAddressRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/starlinkaddresses/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

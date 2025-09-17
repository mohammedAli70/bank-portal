/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateCustomerTypeRequest } from '../models/CreateCustomerTypeRequest';
import type { CustomerTypeDto } from '../models/CustomerTypeDto';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportCustomerTypeRequest } from '../models/ExportCustomerTypeRequest';
import type { PaginationResponseOfCustomerTypeDto } from '../models/PaginationResponseOfCustomerTypeDto';
import type { SearchCustomerTypeRequest } from '../models/SearchCustomerTypeRequest';
import type { UpdateCustomerTypeRequest } from '../models/UpdateCustomerTypeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomerTypesService {
    /**
     * Search CustomerTypes using available filters.
     * @param requestBody
     * @returns PaginationResponseOfCustomerTypeDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerTypesSearch(
        requestBody: SearchCustomerTypeRequest,
    ): CancelablePromise<PaginationResponseOfCustomerTypeDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customertypes/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get CustomerType details.
     * @param id
     * @returns CustomerTypeDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerTypesGet(
        id: number,
    ): CancelablePromise<CustomerTypeDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customertypes/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a CustomerType.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerTypesUpdate(
        id: number,
        requestBody: UpdateCustomerTypeRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/customertypes/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a CustomerType.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerTypesDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/customertypes/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get CustomerType details via dapper.
     * @param id
     * @returns CustomerTypeDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerTypesGetDapper(
        id?: number,
    ): CancelablePromise<CustomerTypeDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customertypes/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new CustomerType.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerTypesCreate(
        requestBody: CreateCustomerTypeRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customertypes',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a CustomerTypes.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static customerTypesExport(
        requestBody: ExportCustomerTypeRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customertypes/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

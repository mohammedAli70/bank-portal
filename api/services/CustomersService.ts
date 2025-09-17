/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateCustomerRequest } from '../models/CreateCustomerRequest';
import type { CustomerDto } from '../models/CustomerDto';
import type { ErrorResult } from '../models/ErrorResult';
import type { PaginationResponseOfCustomerDto } from '../models/PaginationResponseOfCustomerDto';
import type { SearchCustomerRequest } from '../models/SearchCustomerRequest';
import type { UpdateCustomerRequest } from '../models/UpdateCustomerRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomersService {
    /**
     * Search Customers using available filters.
     * @param requestBody
     * @returns PaginationResponseOfCustomerDto
     * @throws ApiError
     */
    public static customersSearch(
        requestBody: SearchCustomerRequest,
    ): CancelablePromise<PaginationResponseOfCustomerDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customers/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get Customer details.
     * @param id
     * @returns CustomerDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customersGet(
        id: number,
    ): CancelablePromise<CustomerDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a Customer.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customersUpdate(
        id: number,
        requestBody: UpdateCustomerRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/customers/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a Customer.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customersDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/customers/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get Customer details via dapper.
     * @param id
     * @returns CustomerDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customersGetDapper(
        id?: number,
    ): CancelablePromise<CustomerDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customers/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new Customer.
     * @param requestBody
     * @returns number
     * @throws ApiError
     */
    public static customersCreate(
        requestBody: CreateCustomerRequest,
    ): CancelablePromise<number> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customers',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a Customers.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static customersExport(
        requestBody: SearchCustomerRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customers/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

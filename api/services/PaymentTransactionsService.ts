/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreatePaymentTransactionRequest } from '../models/CreatePaymentTransactionRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { PaginationResponseOfPaymentTransactionDto } from '../models/PaginationResponseOfPaymentTransactionDto';
import type { PaymentTransactionDto } from '../models/PaymentTransactionDto';
import type { SearchPaymentTransactionRequest } from '../models/SearchPaymentTransactionRequest';
import type { UpdatePaymentTransactionRequest } from '../models/UpdatePaymentTransactionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PaymentTransactionsService {
    /**
     * Search PaymentTransaction using available filters.
     * @param requestBody
     * @returns PaginationResponseOfPaymentTransactionDto
     * @throws ApiError
     */
    public static paymentTransactionsSearch(
        requestBody: SearchPaymentTransactionRequest,
    ): CancelablePromise<PaginationResponseOfPaymentTransactionDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/paymenttransactions/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get PaymentTransaction details.
     * @param id
     * @returns PaymentTransactionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentTransactionsGet(
        id: number,
    ): CancelablePromise<PaymentTransactionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/paymenttransactions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a PaymentTransaction.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentTransactionsUpdate(
        id: number,
        requestBody: UpdatePaymentTransactionRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/paymenttransactions/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a PaymentTransaction.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentTransactionsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/paymenttransactions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get PaymentTransaction via dapper.
     * @param id
     * @returns PaymentTransactionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentTransactionsGetDapper(
        id?: number,
    ): CancelablePromise<PaymentTransactionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/paymenttransactions/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new PaymentTransaction.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static paymentTransactionsCreate(
        requestBody: CreatePaymentTransactionRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/paymenttransactions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a PaymentTransaction.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static paymentTransactionsExport(
        requestBody: SearchPaymentTransactionRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/paymenttransactions/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

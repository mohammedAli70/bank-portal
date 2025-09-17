/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateWalletTransactionRequest } from '../models/CreateWalletTransactionRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportWalletTransactionRequest } from '../models/ExportWalletTransactionRequest';
import type { PaginationResponseOfWalletTransactionDto } from '../models/PaginationResponseOfWalletTransactionDto';
import type { SearchWalletTransactionRequest } from '../models/SearchWalletTransactionRequest';
import type { UpdateWalletTransactionRequest } from '../models/UpdateWalletTransactionRequest';
import type { WalletTransactionDto } from '../models/WalletTransactionDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WalletTransactionsService {
    /**
     * Search WalletTransaction using available filters.
     * @param requestBody
     * @returns PaginationResponseOfWalletTransactionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletTransactionsSearch(
        requestBody: SearchWalletTransactionRequest,
    ): CancelablePromise<PaginationResponseOfWalletTransactionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/wallettransactions/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get WalletTransaction details.
     * @param id
     * @returns WalletTransactionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletTransactionsGet(
        id: number,
    ): CancelablePromise<WalletTransactionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wallettransactions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a WalletTransaction.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletTransactionsUpdate(
        id: number,
        requestBody: UpdateWalletTransactionRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/wallettransactions/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a WalletTransaction.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletTransactionsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/wallettransactions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get WalletTransaction via dapper.
     * @param id
     * @returns WalletTransactionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletTransactionsGetDapper(
        id?: number,
    ): CancelablePromise<WalletTransactionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wallettransactions/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new WalletTransaction.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletTransactionsCreate(
        requestBody: CreateWalletTransactionRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/wallettransactions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a WalletTransaction.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static walletTransactionsExport(
        requestBody: ExportWalletTransactionRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/wallettransactions/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

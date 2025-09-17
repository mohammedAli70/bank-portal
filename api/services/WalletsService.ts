/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateWalletRequest } from '../models/CreateWalletRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportWalletRequest } from '../models/ExportWalletRequest';
import type { PaginationResponseOfWalletDto } from '../models/PaginationResponseOfWalletDto';
import type { SearchWalletRequest } from '../models/SearchWalletRequest';
import type { UpdateWalletRequest } from '../models/UpdateWalletRequest';
import type { WalletDto } from '../models/WalletDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WalletsService {
    /**
     * Search Wallet using available filters.
     * @param requestBody
     * @returns PaginationResponseOfWalletDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletsSearch(
        requestBody: SearchWalletRequest,
    ): CancelablePromise<PaginationResponseOfWalletDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/wallets/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get Wallet details.
     * @param id
     * @returns WalletDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletsGet(
        id: number,
    ): CancelablePromise<WalletDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wallets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a Wallet.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletsUpdate(
        id: number,
        requestBody: UpdateWalletRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/wallets/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a Wallet.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/wallets/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get Wallet via dapper.
     * @param id
     * @returns WalletDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletsGetDapper(
        id?: number,
    ): CancelablePromise<WalletDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/wallets/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new Wallet.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static walletsCreate(
        requestBody: CreateWalletRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/wallets',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a Wallet.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static walletsExport(
        requestBody: ExportWalletRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/wallets/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

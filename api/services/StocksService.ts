/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorResult } from '../models/ErrorResult';
import type { PaginationResponseOfStockDto } from '../models/PaginationResponseOfStockDto';
import type { SearchStockRequest } from '../models/SearchStockRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class StocksService {
    /**
     * Search Stock using available filters.
     * @param requestBody
     * @returns PaginationResponseOfStockDto
     * @throws ApiError
     */
    public static stocksSearch(
        requestBody: SearchStockRequest,
    ): CancelablePromise<PaginationResponseOfStockDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/stocks/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a Stock.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static stocksDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/stocks/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Export a Stock.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static stocksExport(
        requestBody: SearchStockRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/stocks/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

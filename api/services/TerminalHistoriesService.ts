/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorResult } from '../models/ErrorResult';
import type { PaginationResponseOfTerminalHistoryDto } from '../models/PaginationResponseOfTerminalHistoryDto';
import type { SearchTerminalHistoryRequest } from '../models/SearchTerminalHistoryRequest';
import type { TerminalHistoryDto } from '../models/TerminalHistoryDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TerminalHistoriesService {
    /**
     * Search Terminal Histories using available filters.
     * @param requestBody
     * @returns PaginationResponseOfTerminalHistoryDto
     * @throws ApiError
     */
    public static terminalHistoriesSearch(
        requestBody: SearchTerminalHistoryRequest,
    ): CancelablePromise<PaginationResponseOfTerminalHistoryDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/terminalhistories/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get Terminal details.
     * @param id
     * @returns TerminalHistoryDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static terminalHistoriesGet(
        id: number,
    ): CancelablePromise<TerminalHistoryDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/terminalhistories/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Export a Terminal.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static terminalHistoriesExport(
        requestBody: SearchTerminalHistoryRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/terminalhistories/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

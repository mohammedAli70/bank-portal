/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOfInteger } from '../models/ApiResponseOfInteger';
import type { ApiResponseOfObject } from '../models/ApiResponseOfObject';
import type { ApiResponseOfRouterConfigResponseServiceResponse } from '../models/ApiResponseOfRouterConfigResponseServiceResponse';
import type { CheckKitsInStockRequest } from '../models/CheckKitsInStockRequest';
import type { CheckKitStatusDto } from '../models/CheckKitStatusDto';
import type { CheckTerminalDto } from '../models/CheckTerminalDto';
import type { CreateTerminalRequest } from '../models/CreateTerminalRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportTerminalRequest } from '../models/ExportTerminalRequest';
import type { PaginationResponseOfTerminalDto } from '../models/PaginationResponseOfTerminalDto';
import type { RemoveKitDto } from '../models/RemoveKitDto';
import type { RouterConfigRequest } from '../models/RouterConfigRequest';
import type { SearchTerminalRequest } from '../models/SearchTerminalRequest';
import type { TerminalDto } from '../models/TerminalDto';
import type { TerminalKitResult } from '../models/TerminalKitResult';
import type { TransferTerminalRequest } from '../models/TransferTerminalRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TerminalsService {
    /**
     * Search Terminal using available filters.
     * @param requestBody
     * @returns PaginationResponseOfTerminalDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static terminalsSearch(
        requestBody: SearchTerminalRequest,
    ): CancelablePromise<PaginationResponseOfTerminalDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/terminals/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * check Terminal details.
     * @param kit
     * @returns CheckTerminalDto
     * @throws ApiError
     */
    public static terminalsCheckTerminal(
        kit?: string,
    ): CancelablePromise<CheckTerminalDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/terminals/check',
            query: {
                'kit': kit,
            },
        });
    }
    /**
     * Check if terminals exist in a specified agent or warehouse. and not linked with order item
     * @param requestBody
     * @returns CheckKitStatusDto
     * @throws ApiError
     */
    public static terminalsCheckTerminals(
        requestBody: CheckKitsInStockRequest,
    ): CancelablePromise<Array<CheckKitStatusDto>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/terminals/check-terminals-local',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * removeKit Terminal details.
     * @param kit
     * @returns RemoveKitDto
     * @throws ApiError
     */
    public static terminalsRemoveKit(
        kit?: string,
    ): CancelablePromise<RemoveKitDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/terminals/removekit',
            query: {
                'kit': kit,
            },
        });
    }
    /**
     * Get Terminal details.
     * @param id
     * @returns TerminalDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static terminalsGet(
        id: number,
    ): CancelablePromise<TerminalDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/terminals/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Delete a Terminal.
     * @param id
     * @returns ApiResponseOfInteger
     * @returns ErrorResult
     * @throws ApiError
     */
    public static terminalsDelete(
        id: number,
    ): CancelablePromise<ApiResponseOfInteger | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/terminals/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Create a new Terminal.
     * @param requestBody
     * @returns TerminalKitResult
     * @returns ErrorResult
     * @throws ApiError
     */
    public static terminalsCreate(
        requestBody: CreateTerminalRequest,
    ): CancelablePromise<Array<TerminalKitResult> | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/terminals',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Create a new Terminal.
     * @param requestBody
     * @returns TerminalKitResult
     * @throws ApiError
     */
    public static terminalsTransfer(
        requestBody: TransferTerminalRequest,
    ): CancelablePromise<Array<TerminalKitResult>> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/terminals/transfer',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a Terminal.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static terminalsExport(
        requestBody: ExportTerminalRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/terminals/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get the router configuration for a terminal.
     * @param configId
     * @returns ApiResponseOfObject
     * @returns ErrorResult
     * @throws ApiError
     */
    public static terminalsGetRouterConfig(
        configId: string,
    ): CancelablePromise<ApiResponseOfObject | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/terminals/get-router-config/{configId}',
            path: {
                'configId': configId,
            },
        });
    }
    /**
     * Update the router configuration for a terminal.
     * @param routerId
     * @param requestBody
     * @param subscriptionCode
     * @returns ApiResponseOfRouterConfigResponseServiceResponse
     * @throws ApiError
     */
    public static terminalsUpdateRouterConfig(
        routerId: string,
        requestBody: RouterConfigRequest,
        subscriptionCode?: string,
    ): CancelablePromise<ApiResponseOfRouterConfigResponseServiceResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/terminals/update-router-config/{routerId}',
            path: {
                'routerId': routerId,
            },
            query: {
                'subscriptionCode': subscriptionCode,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

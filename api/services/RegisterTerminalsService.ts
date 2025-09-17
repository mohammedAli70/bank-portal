/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateRegisterTerminalRequest } from '../models/CreateRegisterTerminalRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportRegisterTerminalRequest } from '../models/ExportRegisterTerminalRequest';
import type { PaginationResponseOfRegisterTerminalsCustomerDto } from '../models/PaginationResponseOfRegisterTerminalsCustomerDto';
import type { RegisterTerminalsCustomerDto } from '../models/RegisterTerminalsCustomerDto';
import type { SearchRegisterTerminalRequest } from '../models/SearchRegisterTerminalRequest';
import type { UpdateRegisterTerminalRequest } from '../models/UpdateRegisterTerminalRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RegisterTerminalsService {
    /**
     * Search RegisterTerminal using available filters.
     * @param requestBody
     * @returns PaginationResponseOfRegisterTerminalsCustomerDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static registerTerminalsSearch(
        requestBody: SearchRegisterTerminalRequest,
    ): CancelablePromise<PaginationResponseOfRegisterTerminalsCustomerDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/registerterminals/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get RegisterTerminal details.
     * @param id
     * @returns RegisterTerminalsCustomerDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static registerTerminalsGet(
        id: number,
    ): CancelablePromise<RegisterTerminalsCustomerDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/registerterminals/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a RegisterTerminal.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static registerTerminalsUpdate(
        id: number,
        requestBody: UpdateRegisterTerminalRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/registerterminals/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a RegisterTerminal.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static registerTerminalsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/registerterminals/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Create a new RegisterTerminal.
     * @param requestBody
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static registerTerminalsCreate(
        requestBody: CreateRegisterTerminalRequest,
    ): CancelablePromise<Array<string> | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/registerterminals',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a RegisterTerminal.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static registerTerminalsExport(
        requestBody: ExportRegisterTerminalRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/registerterminals/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

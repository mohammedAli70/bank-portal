/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorResult } from '../models/ErrorResult';
import type { PaginationResponseOfAuditDto } from '../models/PaginationResponseOfAuditDto';
import type { SearchLogsRequest } from '../models/SearchLogsRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class LogService {
    /**
     * Get logs details of users.
     * @param requestBody
     * @returns PaginationResponseOfAuditDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static logGetProfile(
        requestBody: SearchLogsRequest,
    ): CancelablePromise<PaginationResponseOfAuditDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/log/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

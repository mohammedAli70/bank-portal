/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorResult } from '../models/ErrorResult';
import type { StatsDto } from '../models/StatsDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DashboardService {
    /**
     * Get statistics for the dashboard.
     * @returns StatsDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static dashboardGet(): CancelablePromise<StatsDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/dashboard',
        });
    }
}

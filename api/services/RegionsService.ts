/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateRegionRequest } from '../models/CreateRegionRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportRegionRequest } from '../models/ExportRegionRequest';
import type { PaginationResponseOfRegionDto } from '../models/PaginationResponseOfRegionDto';
import type { RegionDto } from '../models/RegionDto';
import type { SearchRegionRequest } from '../models/SearchRegionRequest';
import type { UpdateRegionRequest } from '../models/UpdateRegionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RegionsService {
    /**
     * Search Region using available filters.
     * @param requestBody
     * @returns PaginationResponseOfRegionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static regionsSearch(
        requestBody: SearchRegionRequest,
    ): CancelablePromise<PaginationResponseOfRegionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/regions/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get Region details.
     * @param id
     * @returns RegionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static regionsGet(
        id: number,
    ): CancelablePromise<RegionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/regions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a Region.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static regionsUpdate(
        id: number,
        requestBody: UpdateRegionRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/regions/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a Region.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static regionsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/regions/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get Region via dapper.
     * @param id
     * @returns RegionDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static regionsGetDapper(
        id?: number,
    ): CancelablePromise<RegionDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/regions/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new Region.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static regionsCreate(
        requestBody: CreateRegionRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/regions',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a Region.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static regionsExport(
        requestBody: ExportRegionRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/regions/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

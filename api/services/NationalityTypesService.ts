/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateNationalityTypeRequest } from '../models/CreateNationalityTypeRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportNationalityTypeRequest } from '../models/ExportNationalityTypeRequest';
import type { NationalityTypeDto } from '../models/NationalityTypeDto';
import type { PaginationResponseOfNationalityTypeDto } from '../models/PaginationResponseOfNationalityTypeDto';
import type { SearchNationalityTypeRequest } from '../models/SearchNationalityTypeRequest';
import type { UpdateNationalityTypeRequest } from '../models/UpdateNationalityTypeRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class NationalityTypesService {
    /**
     * Search NationalityTypes using available filters.
     * @param requestBody
     * @returns PaginationResponseOfNationalityTypeDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static nationalityTypesSearch(
        requestBody: SearchNationalityTypeRequest,
    ): CancelablePromise<PaginationResponseOfNationalityTypeDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/nationalitytypes/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get NationalityType details.
     * @param id
     * @returns NationalityTypeDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static nationalityTypesGet(
        id: number,
    ): CancelablePromise<NationalityTypeDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/nationalitytypes/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a NationalityType.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static nationalityTypesUpdate(
        id: number,
        requestBody: UpdateNationalityTypeRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/nationalitytypes/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a NationalityType.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static nationalityTypesDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/nationalitytypes/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get NationalityType details via dapper.
     * @param id
     * @returns NationalityTypeDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static nationalityTypesGetDapper(
        id?: number,
    ): CancelablePromise<NationalityTypeDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/nationalitytypes/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new NationalityType.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static nationalityTypesCreate(
        requestBody: CreateNationalityTypeRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/nationalitytypes',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a NationalityTypes.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static nationalityTypesExport(
        requestBody: ExportNationalityTypeRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/nationalitytypes/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

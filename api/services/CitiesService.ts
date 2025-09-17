/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CityDto } from '../models/CityDto';
import type { CreateCityRequest } from '../models/CreateCityRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportCityRequest } from '../models/ExportCityRequest';
import type { PaginationResponseOfCityDto } from '../models/PaginationResponseOfCityDto';
import type { SearchCityRequest } from '../models/SearchCityRequest';
import type { UpdateCityRequest } from '../models/UpdateCityRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CitiesService {
    /**
     * Search City using available filters.
     * @param requestBody
     * @returns PaginationResponseOfCityDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static citiesSearch(
        requestBody: SearchCityRequest,
    ): CancelablePromise<PaginationResponseOfCityDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/cities/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get City details.
     * @param id
     * @returns CityDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static citiesGet(
        id: number,
    ): CancelablePromise<CityDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/cities/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a City.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static citiesUpdate(
        id: number,
        requestBody: UpdateCityRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/cities/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a City.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static citiesDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/cities/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get City via dapper.
     * @param id
     * @returns CityDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static citiesGetDapper(
        id?: number,
    ): CancelablePromise<CityDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/cities/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new City.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static citiesCreate(
        requestBody: CreateCityRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/cities',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a City.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static citiesExport(
        requestBody: ExportCityRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/cities/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

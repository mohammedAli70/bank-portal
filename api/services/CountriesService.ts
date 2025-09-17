/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CountryDto } from '../models/CountryDto';
import type { CreateCountryRequest } from '../models/CreateCountryRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportCountryRequest } from '../models/ExportCountryRequest';
import type { PaginationResponseOfCountryDto } from '../models/PaginationResponseOfCountryDto';
import type { SearchCountryRequest } from '../models/SearchCountryRequest';
import type { UpdateCountryRequest } from '../models/UpdateCountryRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CountriesService {
    /**
     * Search Country using available filters.
     * @param requestBody
     * @returns PaginationResponseOfCountryDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static countriesSearch(
        requestBody: SearchCountryRequest,
    ): CancelablePromise<PaginationResponseOfCountryDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/countries/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get Country details.
     * @param id
     * @returns CountryDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static countriesGet(
        id: number,
    ): CancelablePromise<CountryDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/countries/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a Country.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static countriesUpdate(
        id: number,
        requestBody: UpdateCountryRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/countries/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a Country.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static countriesDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/countries/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get Country via dapper.
     * @param id
     * @returns CountryDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static countriesGetDapper(
        id?: number,
    ): CancelablePromise<CountryDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/countries/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new Country.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static countriesCreate(
        requestBody: CreateCountryRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/countries',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a Country.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static countriesExport(
        requestBody: ExportCountryRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/countries/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BrandDto } from '../models/BrandDto';
import type { CreateBrandRequest } from '../models/CreateBrandRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { PaginationResponseOfBrandDto } from '../models/PaginationResponseOfBrandDto';
import type { SearchBrandRequest } from '../models/SearchBrandRequest';
import type { UpdateBrandRequest } from '../models/UpdateBrandRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BrandsService {
    /**
     * Search brands using available filters.
     * @param requestBody
     * @returns PaginationResponseOfBrandDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static brandsSearch(
        requestBody: SearchBrandRequest,
    ): CancelablePromise<PaginationResponseOfBrandDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/brands/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get brand details.
     * @param id
     * @returns BrandDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static brandsGet(
        id: number,
    ): CancelablePromise<BrandDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/brands/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a brand.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static brandsUpdate(
        id: number,
        requestBody: UpdateBrandRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/brands/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a brand.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static brandsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/brands/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Create a new brand.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static brandsCreate(
        requestBody: CreateBrandRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/brands',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

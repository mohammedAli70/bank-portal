/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateProductRequest } from '../models/CreateProductRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportProductRequest } from '../models/ExportProductRequest';
import type { PaginationResponseOfProductDto } from '../models/PaginationResponseOfProductDto';
import type { ProductDto } from '../models/ProductDto';
import type { SearchProductRequest } from '../models/SearchProductRequest';
import type { UpdateProductRequest } from '../models/UpdateProductRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductsService {
    /**
     * Search products using available filters.
     * @param requestBody
     * @returns PaginationResponseOfProductDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productsSearch(
        requestBody: SearchProductRequest,
    ): CancelablePromise<PaginationResponseOfProductDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/products/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get product details.
     * @param id
     * @returns ProductDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productsGet(
        id: number,
    ): CancelablePromise<ProductDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/products/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a product.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productsUpdate(
        id: number,
        requestBody: UpdateProductRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/products/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a product.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/products/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get product details via dapper.
     * @param id
     * @returns ProductDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productsGetDapper(
        id?: number,
    ): CancelablePromise<ProductDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/products/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new product.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productsCreate(
        requestBody: CreateProductRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/products',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a products.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static productsExport(
        requestBody: ExportProductRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/products/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

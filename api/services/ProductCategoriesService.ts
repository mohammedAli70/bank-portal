/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateProductCategoryRequest } from '../models/CreateProductCategoryRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { PaginationResponseOfProductCategoryDto } from '../models/PaginationResponseOfProductCategoryDto';
import type { ProductCategoryDto } from '../models/ProductCategoryDto';
import type { SearchProductCategoryRequest } from '../models/SearchProductCategoryRequest';
import type { UpdateProductCategoryRequest } from '../models/UpdateProductCategoryRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductCategoriesService {
    /**
     * Search ProductCategories using available filters.
     * @param requestBody
     * @returns PaginationResponseOfProductCategoryDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productCategoriesSearch(
        requestBody: SearchProductCategoryRequest,
    ): CancelablePromise<PaginationResponseOfProductCategoryDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/productcategories/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get ProductCategory details.
     * @param id
     * @returns ProductCategoryDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productCategoriesGet(
        id: number,
    ): CancelablePromise<ProductCategoryDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/productcategories/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a ProductCategory.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productCategoriesUpdate(
        id: number,
        requestBody: UpdateProductCategoryRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/productcategories/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a ProductCategory.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productCategoriesDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/productcategories/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Create a new ProductCategory.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static productCategoriesCreate(
        requestBody: CreateProductCategoryRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/productcategories',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

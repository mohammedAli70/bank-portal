/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOfQuotationRequestDto } from '../models/ApiResponseOfQuotationRequestDto';
import type { ApiResponseOfString } from '../models/ApiResponseOfString';
import type { CreateQuotationRequestDto } from '../models/CreateQuotationRequestDto';
import type { ErrorResult } from '../models/ErrorResult';
import type { PaginationResponseOfQuotationRequestDto } from '../models/PaginationResponseOfQuotationRequestDto';
import type { SearchQuotationRequest } from '../models/SearchQuotationRequest';
import type { UpdateQuotationRequestDto } from '../models/UpdateQuotationRequestDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class QuotationRequestsService {
    /**
     * Search Quotation Requests using available filters.
     * @param requestBody
     * @returns PaginationResponseOfQuotationRequestDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static quotationRequestsSearch(
        requestBody: SearchQuotationRequest,
    ): CancelablePromise<PaginationResponseOfQuotationRequestDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/quotationrequests/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Create a new quotation request
     * Creates a new quotation request with the provided details.
     * @param requestBody
     * @returns ApiResponseOfQuotationRequestDto
     * @throws ApiError
     */
    public static quotationRequestsCreate(
        requestBody: CreateQuotationRequestDto,
    ): CancelablePromise<ApiResponseOfQuotationRequestDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/quotationrequests',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get a quotation request by ID
     * Retrieves a quotation request by its ID.
     * @param id
     * @returns ApiResponseOfQuotationRequestDto
     * @throws ApiError
     */
    public static quotationRequestsGetById(
        id: number,
    ): CancelablePromise<ApiResponseOfQuotationRequestDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/quotationrequests/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a quotation request
     * Updates an existing quotation request with the provided details.
     * @param id
     * @param requestBody
     * @returns ApiResponseOfQuotationRequestDto
     * @throws ApiError
     */
    public static quotationRequestsUpdate(
        id: number,
        requestBody: UpdateQuotationRequestDto,
    ): CancelablePromise<ApiResponseOfQuotationRequestDto> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/quotationrequests/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a quotation request
     * Deletes an existing quotation request by its ID.
     * @param id
     * @returns ApiResponseOfString
     * @throws ApiError
     */
    public static quotationRequestsDelete(
        id: number,
    ): CancelablePromise<ApiResponseOfString> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/quotationrequests/{id}',
            path: {
                'id': id,
            },
        });
    }
}

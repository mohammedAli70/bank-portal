/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateCustomerAttachmentRequest } from '../models/CreateCustomerAttachmentRequest';
import type { CustomerAttachmentDto } from '../models/CustomerAttachmentDto';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportCustomerAttachmentRequest } from '../models/ExportCustomerAttachmentRequest';
import type { PaginationResponseOfCustomerAttachmentDto } from '../models/PaginationResponseOfCustomerAttachmentDto';
import type { SearchCustomerAttachmentRequest } from '../models/SearchCustomerAttachmentRequest';
import type { UpdateCustomerAttachmentRequest } from '../models/UpdateCustomerAttachmentRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CustomerAttachmentsService {
    /**
     * Search CustomerAttachmentAttachments using available filters.
     * @param requestBody
     * @returns PaginationResponseOfCustomerAttachmentDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerAttachmentsSearch(
        requestBody: SearchCustomerAttachmentRequest,
    ): CancelablePromise<PaginationResponseOfCustomerAttachmentDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customerattachments/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get CustomerAttachment details.
     * @param id
     * @returns CustomerAttachmentDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerAttachmentsGet(
        id: number,
    ): CancelablePromise<CustomerAttachmentDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customerattachments/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a CustomerAttachment.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerAttachmentsUpdate(
        id: number,
        requestBody: UpdateCustomerAttachmentRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/customerattachments/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a CustomerAttachment.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerAttachmentsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/customerattachments/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get CustomerAttachment details via dapper.
     * @param id
     * @returns CustomerAttachmentDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerAttachmentsGetDapper(
        id?: number,
    ): CancelablePromise<CustomerAttachmentDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/customerattachments/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new CustomerAttachment.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static customerAttachmentsCreate(
        requestBody: CreateCustomerAttachmentRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customerattachments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a CustomerAttachmentAttachments.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static customerAttachmentsExport(
        requestBody: ExportCustomerAttachmentRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/customerattachments/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateOrderAttachmentRequest } from '../models/CreateOrderAttachmentRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportOrderAttachmentRequest } from '../models/ExportOrderAttachmentRequest';
import type { OrderAttachmentDto } from '../models/OrderAttachmentDto';
import type { PaginationResponseOfOrderAttachmentDto } from '../models/PaginationResponseOfOrderAttachmentDto';
import type { SearchOrderAttachmentRequest } from '../models/SearchOrderAttachmentRequest';
import type { UpdateOrderAttachmentRequest } from '../models/UpdateOrderAttachmentRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrderAttachmentsService {
    /**
     * Search OrderAttachment using available filters.
     * @param requestBody
     * @returns PaginationResponseOfOrderAttachmentDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static orderAttachmentsSearch(
        requestBody: SearchOrderAttachmentRequest,
    ): CancelablePromise<PaginationResponseOfOrderAttachmentDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/orderattachments/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get OrderAttachments details.
     * @param id
     * @returns OrderAttachmentDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static orderAttachmentsGet(
        id: number,
    ): CancelablePromise<OrderAttachmentDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/orderattachments/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a OrderAttachment.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static orderAttachmentsUpdate(
        id: number,
        requestBody: UpdateOrderAttachmentRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/orderattachments/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a OrderAttachment.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static orderAttachmentsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/orderattachments/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get OrderAttachment via dapper.
     * @param id
     * @returns OrderAttachmentDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static orderAttachmentsGetDapper(
        id?: number,
    ): CancelablePromise<OrderAttachmentDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/orderattachments/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new OrderAttachment.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static orderAttachmentsCreate(
        requestBody: CreateOrderAttachmentRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/orderattachments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a OrderAttachment.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static orderAttachmentsExport(
        requestBody: ExportOrderAttachmentRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/orderattachments/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

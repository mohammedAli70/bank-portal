/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOfObject } from '../models/ApiResponseOfObject';
import type { ApiResponseOfOrderResponse } from '../models/ApiResponseOfOrderResponse';
import type { ApiResponseOfUpdateOrderItemTerminalIdsResponse } from '../models/ApiResponseOfUpdateOrderItemTerminalIdsResponse';
import type { ContractDto } from '../models/ContractDto';
import type { CreateOrderRequest } from '../models/CreateOrderRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportOrderRequest } from '../models/ExportOrderRequest';
import type { OrderDto } from '../models/OrderDto';
import type { PaginationResponseOfOrderDto } from '../models/PaginationResponseOfOrderDto';
import type { PaymentConfirmationRequest } from '../models/PaymentConfirmationRequest';
import type { SearchOrderRequest } from '../models/SearchOrderRequest';
import type { UpdateOrderItemTerminalIdsRequest } from '../models/UpdateOrderItemTerminalIdsRequest';
import type { UpdateOrderRequest } from '../models/UpdateOrderRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrdersService {
    /**
     * Search Order using available filters.
     * @param requestBody
     * @returns PaginationResponseOfOrderDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersSearch(
        requestBody: SearchOrderRequest,
    ): CancelablePromise<PaginationResponseOfOrderDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/orders/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get Orders details.
     * @param id
     * @returns OrderDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersGet(
        id: number,
    ): CancelablePromise<OrderDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/orders/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a Order.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersUpdate(
        id: number,
        requestBody: UpdateOrderRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/orders/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a Order.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/orders/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get Order via dapper.
     * @param id
     * @returns OrderDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersGetDapper(
        id?: number,
    ): CancelablePromise<OrderDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/orders/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Get Order Contract.
     * @param id
     * @returns OrderDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersGetOrderContract(
        id?: number,
    ): CancelablePromise<OrderDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/orders/getordercontract',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new Order.
     * @param requestBody
     * @returns ApiResponseOfOrderResponse
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersCreate(
        requestBody: CreateOrderRequest,
    ): CancelablePromise<ApiResponseOfOrderResponse | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/orders',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Update Order Item Terminals
     * @param requestBody
     * @returns ApiResponseOfUpdateOrderItemTerminalIdsResponse
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersUpdateTerminals(
        requestBody: UpdateOrderItemTerminalIdsRequest,
    ): CancelablePromise<ApiResponseOfUpdateOrderItemTerminalIdsResponse | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/orders/updateterminals',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Process cash payment for an Order.
     * @param requestBody
     * @returns ApiResponseOfObject
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersCreateCashPayment(
        requestBody: PaymentConfirmationRequest,
    ): CancelablePromise<ApiResponseOfObject | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/orders/cash-payment',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Process transfer payment for an Order.
     * @param requestBody
     * @returns ApiResponseOfObject
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersCreateTransferPayment(
        requestBody: PaymentConfirmationRequest,
    ): CancelablePromise<ApiResponseOfObject | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/orders/transfer-payment',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a Order.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static ordersExport(
        requestBody: ExportOrderRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/orders/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get contract data for an order.
     * @param orderId
     * @returns ContractDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static ordersGetContract(
        orderId: number,
    ): CancelablePromise<ContractDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/orders/contract/{orderId}',
            path: {
                'orderId': orderId,
            },
        });
    }
}

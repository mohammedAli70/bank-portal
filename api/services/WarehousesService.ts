/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BranchWarehouseDto } from '../models/BranchWarehouseDto';
import type { CreateBranchWarehouseRequest } from '../models/CreateBranchWarehouseRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportBranchWarehouseRequest } from '../models/ExportBranchWarehouseRequest';
import type { PaginationResponseOfBranchWarehouseDto } from '../models/PaginationResponseOfBranchWarehouseDto';
import type { SearchBranchWarehouseRequest } from '../models/SearchBranchWarehouseRequest';
import type { UpdateBranchWarehouseRequest } from '../models/UpdateBranchWarehouseRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WarehousesService {
    /**
     * Search BranchWarehouses using available filters.
     * @param requestBody
     * @returns PaginationResponseOfBranchWarehouseDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static warehousesSearch(
        requestBody: SearchBranchWarehouseRequest,
    ): CancelablePromise<PaginationResponseOfBranchWarehouseDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/warehouses/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get BranchWarehouse details.
     * @param id
     * @returns BranchWarehouseDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static warehousesGet(
        id: number,
    ): CancelablePromise<BranchWarehouseDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/warehouses/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a BranchWarehouse.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static warehousesUpdate(
        id: number,
        requestBody: UpdateBranchWarehouseRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/warehouses/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a BranchWarehouse.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static warehousesDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/warehouses/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get BranchWarehouse details via dapper.
     * @param id
     * @returns BranchWarehouseDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static warehousesGetDapper(
        id?: number,
    ): CancelablePromise<BranchWarehouseDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/warehouses/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new BranchWarehouse.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static warehousesCreate(
        requestBody: CreateBranchWarehouseRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/warehouses',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a BranchWarehouses.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static warehousesExport(
        requestBody: ExportBranchWarehouseRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/warehouses/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BranchDto } from '../models/BranchDto';
import type { CreateBranchRequest } from '../models/CreateBranchRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportBranchRequest } from '../models/ExportBranchRequest';
import type { PaginationResponseOfBranchDto } from '../models/PaginationResponseOfBranchDto';
import type { SearchBranchRequest } from '../models/SearchBranchRequest';
import type { UpdateBranchRequest } from '../models/UpdateBranchRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class BranchesService {
    /**
     * Search Branches using available filters.
     * @param requestBody
     * @returns PaginationResponseOfBranchDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static branchesSearch(
        requestBody: SearchBranchRequest,
    ): CancelablePromise<PaginationResponseOfBranchDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/branches/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get Branch details.
     * @param id
     * @returns BranchDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static branchesGet(
        id: number,
    ): CancelablePromise<BranchDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/branches/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a Branch.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static branchesUpdate(
        id: number,
        requestBody: UpdateBranchRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/branches/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a Branch.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static branchesDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/branches/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get Branch details via dapper.
     * @param id
     * @returns BranchDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static branchesGetDapper(
        id?: number,
    ): CancelablePromise<BranchDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/branches/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new Branch.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static branchesCreate(
        requestBody: CreateBranchRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/branches',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a Branches.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static branchesExport(
        requestBody: ExportBranchRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/branches/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

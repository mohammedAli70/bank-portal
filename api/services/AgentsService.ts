/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AgentDto } from '../models/AgentDto';
import type { CreateAgentRequest } from '../models/CreateAgentRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportAgentRequest } from '../models/ExportAgentRequest';
import type { PaginationResponseOfAgentDto } from '../models/PaginationResponseOfAgentDto';
import type { SearchAgentRequest } from '../models/SearchAgentRequest';
import type { UpdateAgentRequest } from '../models/UpdateAgentRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AgentsService {
    /**
     * Search Agent using available filters.
     * @param requestBody
     * @returns PaginationResponseOfAgentDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static agentsSearch(
        requestBody: SearchAgentRequest,
    ): CancelablePromise<PaginationResponseOfAgentDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/agents/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get product details.
     * @param id
     * @returns AgentDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static agentsGet(
        id: number,
    ): CancelablePromise<AgentDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agents/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a Agent.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static agentsUpdate(
        id: number,
        requestBody: UpdateAgentRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/agents/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a Agent.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static agentsDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/agents/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get Agent via dapper.
     * @param id
     * @returns AgentDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static agentsGetDapper(
        id?: number,
    ): CancelablePromise<AgentDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/agents/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new Agent.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static agentsCreate(
        requestBody: CreateAgentRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/agents',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Export a Agent.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static agentsExport(
        requestBody: ExportAgentRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/agents/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

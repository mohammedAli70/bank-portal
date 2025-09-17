/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateOrUpdateRoleRequest } from '../models/CreateOrUpdateRoleRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { RoleDto } from '../models/RoleDto';
import type { UpdateRolePermissionsRequest } from '../models/UpdateRolePermissionsRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RolesService {
    /**
     * Get a list of all roles.
     * @returns RoleDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static rolesGetList(): CancelablePromise<Array<RoleDto> | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/roles',
        });
    }
    /**
     * Create or update a role.
     * @param requestBody
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static rolesRegisterRole(
        requestBody: CreateOrUpdateRoleRequest,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/roles',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get role details.
     * @param id
     * @returns RoleDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static rolesGetById(
        id: string,
    ): CancelablePromise<RoleDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/roles/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Delete a role.
     * @param id
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static rolesDelete(
        id: string,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/roles/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get role details with its permissions.
     * @param id
     * @returns RoleDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static rolesGetByIdWithPermissions(
        id: string,
    ): CancelablePromise<RoleDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/roles/{id}/permissions',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a role's permissions.
     * @param id
     * @param requestBody
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static rolesUpdatePermissions(
        id: string,
        requestBody: UpdateRolePermissionsRequest,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/roles/{id}/permissions',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * View a role's permissions.
     * @returns string
     * @throws ApiError
     */
    public static rolesViewPermissions(): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/roles/permissions',
        });
    }
}

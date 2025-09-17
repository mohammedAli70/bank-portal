/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOfString } from '../models/ApiResponseOfString';
import type { CreateUserRequest } from '../models/CreateUserRequest';
import type { CreateUserRequest2 } from '../models/CreateUserRequest2';
import type { ErrorResult } from '../models/ErrorResult';
import type { ExportUserRequest } from '../models/ExportUserRequest';
import type { ForgotPasswordRequest } from '../models/ForgotPasswordRequest';
import type { Permissions } from '../models/Permissions';
import type { ResetPasswordRequest } from '../models/ResetPasswordRequest';
import type { SearchUserRequest } from '../models/SearchUserRequest';
import type { ToggleUserStatusRequest } from '../models/ToggleUserStatusRequest';
import type { UpdateUserRequest } from '../models/UpdateUserRequest';
import type { UserDetailsDto } from '../models/UserDetailsDto';
import type { UserDto } from '../models/UserDto';
import type { UserRoleDto } from '../models/UserRoleDto';
import type { UserRolesRequest } from '../models/UserRolesRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UsersService {
    /**
     * Search users directly using available filters.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static usersSearchUsersDirectly(
        requestBody: SearchUserRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/users/search',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get User details.
     * @param id
     * @returns UserDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersGet(
        id: number,
    ): CancelablePromise<UserDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/users/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a User.
     * @param id
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersUpdate(
        id: number,
        requestBody: UpdateUserRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/users/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Delete a User.
     * @param id
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersDelete(
        id: number,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/users/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get User Permissions via dapper.
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersGetUserPermissionsRequest(): CancelablePromise<Array<string> | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/users/getpermissions',
        });
    }
    /**
     * Get User Permissions
     * @returns Permissions
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersGetRolePermissionsRequest(): CancelablePromise<Array<Permissions> | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/users/getrolepermissions',
        });
    }
    /**
     * Get User via dapper.
     * @param id
     * @returns UserDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersGetDapper(
        id?: number,
    ): CancelablePromise<UserDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/users/getviadapper',
            query: {
                'id': id,
            },
        });
    }
    /**
     * Create a new User.
     * @param requestBody
     * @returns number
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersCreate(
        requestBody: CreateUserRequest,
    ): CancelablePromise<number | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/users',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param identityUserId
     * @param newRole
     * @returns ApiResponseOfString
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersUpdateUserRole(
        identityUserId: string,
        newRole?: string,
    ): CancelablePromise<ApiResponseOfString | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/users/updateuserrole/{IdentityUserId}',
            path: {
                'IdentityUserId': identityUserId,
            },
            query: {
                'newRole': newRole,
            },
        });
    }
    /**
     * Export a User.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static usersExport(
        requestBody: ExportUserRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/users/export',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get list of all users.
     * @returns UserDetailsDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersGetList(): CancelablePromise<Array<UserDetailsDto> | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users',
        });
    }
    /**
     * Creates a new user.
     * @param requestBody
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersCreate2(
        requestBody: CreateUserRequest2,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get a user's details.
     * @param id
     * @returns UserDetailsDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersGetById(
        id: string,
    ): CancelablePromise<UserDetailsDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/{id}',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Get a user's roles.
     * @param id
     * @returns UserRoleDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersGetRoles(
        id: string,
    ): CancelablePromise<Array<UserRoleDto> | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/{id}/roles',
            path: {
                'id': id,
            },
        });
    }
    /**
     * Update a user's assigned roles.
     * @param id
     * @param requestBody
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersAssignRoles(
        id: string,
        requestBody: UserRolesRequest,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/{id}/roles',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Anonymous user creates a user.
     * @param requestBody
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersSelfRegister(
        requestBody: CreateUserRequest2,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/self-register',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Toggle a user's active status.
     * @param id
     * @param requestBody
     * @returns any
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersToggleStatus(
        id: string,
        requestBody: ToggleUserStatusRequest,
    ): CancelablePromise<any | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/{id}/toggle-status',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Confirm email address for a user.
     * @param tenant
     * @param userId
     * @param code
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersConfirmEmail(
        tenant?: string,
        userId?: string,
        code?: string,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/confirm-email',
            query: {
                'tenant': tenant,
                'userId': userId,
                'code': code,
            },
        });
    }
    /**
     * Confirm phone number for a user.
     * @param userId
     * @param code
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersConfirmPhoneNumber(
        userId?: string,
        code?: string,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/users/confirm-phone-number',
            query: {
                'userId': userId,
                'code': code,
            },
        });
    }
    /**
     * Request a password reset email for a user.
     * @param requestBody
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersForgotPassword(
        requestBody: ForgotPasswordRequest,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/forgot-password',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Reset a user's password.
     * @param requestBody
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static usersResetPassword(
        requestBody: ResetPasswordRequest,
    ): CancelablePromise<string | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/reset-password',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

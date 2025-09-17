/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOfObject } from '../models/ApiResponseOfObject';
import type { AuditDto } from '../models/AuditDto';
import type { ChangePasswordRequest } from '../models/ChangePasswordRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { UpdateProfileRequest } from '../models/UpdateProfileRequest';
import type { UserDto } from '../models/UserDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PersonalService {
    /**
     * Get profile details of currently logged in user.
     * @returns UserDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static personalGetProfile(): CancelablePromise<UserDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/personal/profile',
        });
    }
    /**
     * Update profile details of currently logged in user.
     * @param requestBody
     * @returns any
     * @returns ErrorResult
     * @throws ApiError
     */
    public static personalUpdateProfile(
        requestBody: UpdateProfileRequest,
    ): CancelablePromise<any | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/personal/profile',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Change password of currently logged-in user.
     * @param requestBody
     * @returns ApiResponseOfObject
     * @returns ErrorResult
     * @throws ApiError
     */
    public static personalChangePassword(
        requestBody: ChangePasswordRequest,
    ): CancelablePromise<ApiResponseOfObject | ErrorResult> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/personal/change-password',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Get permissions of currently logged in user.
     * @returns string
     * @returns ErrorResult
     * @throws ApiError
     */
    public static personalGetPermissions(): CancelablePromise<Array<string> | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/personal/permissions',
        });
    }
    /**
     * Get audit logs of currently logged in user.
     * @returns AuditDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static personalGetLogs(): CancelablePromise<Array<AuditDto> | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/personal/logs',
        });
    }
}

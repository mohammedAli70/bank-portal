/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApproveRegisterDeviceDto } from '../models/ApproveRegisterDeviceDto';
import type { ApproveRegisterDeviceRequest } from '../models/ApproveRegisterDeviceRequest';
import type { ErrorResult } from '../models/ErrorResult';
import type { RegisterDeviceDto } from '../models/RegisterDeviceDto';
import type { RegistreDeviceRequest } from '../models/RegistreDeviceRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RegisterDevicesService {
    /**
     * Get Register Device details.
     * @param query
     * @returns RegisterDeviceDto
     * @returns ErrorResult
     * @throws ApiError
     */
    public static registerDevicesGet(
        query?: string,
    ): CancelablePromise<RegisterDeviceDto | ErrorResult> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/registerdevices/verify',
            query: {
                'query': query,
            },
        });
    }
    /**
     * Create a new RegisterDevice.
     * @param requestBody
     * @returns any
     * @returns ErrorResult
     * @throws ApiError
     */
    public static registerDevicesCreate(
        requestBody: RegistreDeviceRequest,
    ): CancelablePromise<any | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/registerdevices',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Approve a RegisterDevice.
     * @param requestBody
     * @returns ApproveRegisterDeviceDto
     * @throws ApiError
     */
    public static registerDevicesApprove(
        requestBody: ApproveRegisterDeviceRequest,
    ): CancelablePromise<ApproveRegisterDeviceDto> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/registerdevices/approve',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ErrorResult } from '../models/ErrorResult';
import type { OtpLoginRequest } from '../models/OtpLoginRequest';
import type { RefreshTokenRequest } from '../models/RefreshTokenRequest';
import type { TokenRequest } from '../models/TokenRequest';
import type { TokenResponse } from '../models/TokenResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TokensService {
    /**
     * Request an access token using credentials.
     * @param requestBody
     * @returns TokenResponse
     * @returns ErrorResult
     * @throws ApiError
     */
    public static tokensGetToken(
        requestBody: TokenRequest,
    ): CancelablePromise<TokenResponse | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/tokens',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Request an OTP for customer login.
     * @param phoneNumber
     * @returns binary
     * @throws ApiError
     */
    public static tokensRequestOtpForCustomer(
        phoneNumber: string,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/tokens/request-otp-customer/{phoneNumber}',
            path: {
                'phoneNumber': phoneNumber,
            },
        });
    }
    /**
     * Login customer using phone number and OTP.
     * @param requestBody
     * @returns TokenResponse
     * @throws ApiError
     */
    public static tokensLoginWithOtpForCustomer(
        requestBody: OtpLoginRequest,
    ): CancelablePromise<TokenResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/tokens/login-otp-customer',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Request an access token using a refresh token.
     * @param requestBody
     * @returns TokenResponse
     * @returns ErrorResult
     * @throws ApiError
     */
    public static tokensRefresh(
        requestBody: RefreshTokenRequest,
    ): CancelablePromise<TokenResponse | ErrorResult> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/tokens/refresh',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

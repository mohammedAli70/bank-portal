/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { WebhookMessageResponse } from '../models/WebhookMessageResponse';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class WhatsappService {
    /**
     * @param hubMode
     * @param hubChallenge
     * @param hubVerifyToken
     * @returns string
     * @throws ApiError
     */
    public static whatsappSetupWebHook(
        hubMode?: string,
        hubChallenge?: number,
        hubVerifyToken?: string,
    ): CancelablePromise<string> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/webhook',
            query: {
                'hub.mode': hubMode,
                'hub.challenge': hubChallenge,
                'hub.verify_token': hubVerifyToken,
            },
        });
    }
    /**
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static whatsappReceiveNotifcation(
        requestBody: WebhookMessageResponse,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/webhook',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

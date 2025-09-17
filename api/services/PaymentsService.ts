/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseOfCheckPaymentResponse } from '../models/ApiResponseOfCheckPaymentResponse';
import type { PaymentConfirmationRequest } from '../models/PaymentConfirmationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PaymentsService {
    /**
     * check order by payment code or PaymentProvider id.
     * @param query
     * @returns ApiResponseOfCheckPaymentResponse
     * @throws ApiError
     */
    public static paymentsCheckPayment(
        query: number,
    ): CancelablePromise<ApiResponseOfCheckPaymentResponse> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/payments/check/{query}',
            path: {
                'query': query,
            },
        });
    }
    /**
     * confirm payment.
     * @param requestBody
     * @returns binary
     * @throws ApiError
     */
    public static paymentsConfirmPayment(
        requestBody: PaymentConfirmationRequest,
    ): CancelablePromise<Blob> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/payments/confirm',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

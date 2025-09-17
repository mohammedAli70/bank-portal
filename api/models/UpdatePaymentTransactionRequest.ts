/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdatePaymentTransactionRequest = {
    id?: number;
    orderId?: number | null;
    subscriptionId?: number | null;
    paymentProviderId?: number | null;
    agentId?: number | null;
    paymentProviderTransactionId?: string | null;
    note?: string | null;
    amount?: number | null;
    paymentDate?: string | null;
    status?: number | null;
    paymentMethodId?: number;
};


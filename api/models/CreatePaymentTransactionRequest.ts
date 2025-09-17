/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreatePaymentTransactionRequest = {
    orderId?: number | null;
    subscriptionId?: number | null;
    paymentProviderId?: number;
    agentId?: number | null;
    paymentProviderTransactionId?: string | null;
    note?: string | null;
    amount?: number;
    paymentDate?: string;
    isPaid?: boolean;
    paymentMethodId?: number;
};


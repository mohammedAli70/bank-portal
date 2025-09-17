/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type PaymentConfirmationRequest = {
    paymentReferenceId?: string | null;
    paymentCode?: number | null;
    orderId?: number | null;
    subscriptionCode?: number | null;
    subscriptionId?: number | null;
    amountPaid?: number;
    note?: string | null;
    paymentProviderId?: number;
    paymentMethodId?: number | null;
    newsubscriptionBundleId?: number | null;
};


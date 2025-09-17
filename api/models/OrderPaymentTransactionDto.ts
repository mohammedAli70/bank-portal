/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type OrderPaymentTransactionDto = {
    id?: number;
    orderId?: number | null;
    orderCode?: number | null;
    orderCustomerId?: number | null;
    orderCustomerFirstName?: string | null;
    orderCustomerMiddleName?: string | null;
    orderCustomerGrandFatherName?: string | null;
    orderCustomerFamilyName?: string | null;
    orderCustomerCompanyName?: string | null;
    orderCustomerFullName?: string | null;
    paymentProviderId?: number | null;
    paymentProviderName?: string | null;
    paymentProviderNameAr?: string | null;
    agentId?: number | null;
    agentName?: string | null;
    agentNameAr?: string | null;
    paymentProviderTransactionId?: string | null;
    note?: string | null;
    amount?: number;
    paymentDate?: string;
    paymentDateId?: number;
    paymentMethodId?: number;
    status?: number;
};


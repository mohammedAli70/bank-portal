/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { KitInfoDto } from './KitInfoDto';
import type { OrderItemDto } from './OrderItemDto';
import type { PaymentMethodStatus } from './PaymentMethodStatus';
import type { PaymentTransactionStatus } from './PaymentTransactionStatus';
export type PaymentTransactionDto = {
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
    orderType?: number;
    orderOrderItems?: Array<OrderItemDto> | null;
    subscriptionId?: number | null;
    subscriptionCode?: number | null;
    subscriptionSubscriptionBundleName?: string | null;
    subscriptionSubscriptionBundleNameAr?: string | null;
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
    paymentMethodId?: PaymentMethodStatus;
    paymentMethodName?: string;
    paymentCode?: number;
    status?: PaymentTransactionStatus;
    statusName?: string;
    createdBy?: string | null;
    kitInfoExportString?: string;
    kitInfos?: Array<KitInfoDto> | null;
    saleType?: string;
    orderItemsExportString?: string;
};


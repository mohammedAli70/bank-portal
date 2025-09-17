/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerDto } from './CustomerDto';
import type { OrderDto } from './OrderDto';
import type { OrderPaymentTransactionDto } from './OrderPaymentTransactionDto';
import type { SubscriptionPaymentTransactionDto } from './SubscriptionPaymentTransactionDto';
export type StatsDto = {
    totalSubscription?: number;
    totalActiveSubscription?: number;
    totalSuspendedSubscription?: number;
    totalCustomers?: number;
    totalTerminals?: number;
    totalUsedTerminals?: number;
    totalUnUsedTerminals?: number;
    latestCustomers?: Array<CustomerDto> | null;
    latestOrders?: Array<OrderDto> | null;
    latestRegisterDevices?: Array<OrderDto> | null;
    latestOrderPayment?: Array<OrderPaymentTransactionDto> | null;
    latestSubscriptionPayment?: Array<SubscriptionPaymentTransactionDto> | null;
};


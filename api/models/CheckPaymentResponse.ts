/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaymentBreakdown } from './PaymentBreakdown';
import type { PaymentType } from './PaymentType';
export type CheckPaymentResponse = {
    paymentNeeded?: boolean;
    paymentType?: PaymentType;
    totalAmount?: number;
    description?: string;
    descriptionAr?: string;
    orderCode?: number | null;
    orderId?: number | null;
    subscriptionId?: number | null;
    subscriptionCode?: number | null;
    subscriptionName?: string | null;
    subscriptionNameAr?: string | null;
    newSubscriptionBundleId?: number | null;
    endDate?: string | null;
    customerId?: number;
    customerName?: string | null;
    paymentBreakdowns?: Array<PaymentBreakdown>;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { SubscriptionRenewalType } from './SubscriptionRenewalType';
import type { SubscriptionStatus } from './SubscriptionStatus';
export type SubscriptionDto = {
    id?: number;
    code?: number;
    subscriptionBundleId?: number;
    subscriptionBundleBundleName?: string | null;
    subscriptionBundleBundleNameAr?: string | null;
    startlinkAddressId?: string | null;
    startlinkServiceLineNumber?: string | null;
    customerId?: number;
    customerFirstName?: string | null;
    customerMiddleName?: string | null;
    customerGrandFatherName?: string | null;
    customerFamilyName?: string | null;
    customerFullName?: string;
    customerCompanyName?: string | null;
    terminalId?: number;
    terminalKitSerialNumber?: string | null;
    startDate?: string;
    startDateId?: number;
    endDate?: string;
    endDateId?: number;
    renewalDate?: string | null;
    renewalDateId?: number;
    renewalType?: SubscriptionRenewalType;
    renewalTypeName?: string;
    status?: SubscriptionStatus;
    statusName?: string;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataServicePlan } from './DataServicePlan';
import type { DataUsageBillingCycleV2 } from './DataUsageBillingCycleV2';
export type ServiceLineDataUsageForBillingCycles = {
    accountNumber?: string | null;
    serviceLineNumber?: string | null;
    startDate?: string;
    endDate?: string;
    billingCycles?: Array<DataUsageBillingCycleV2> | null;
    servicePlan?: DataServicePlan;
    lastUpdated?: string | null;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataPoolUsagePublicResponse } from './DataPoolUsagePublicResponse';
import type { DataUsageDailyV2 } from './DataUsageDailyV2';
import type { DataUsageOverageLine } from './DataUsageOverageLine';
export type DataUsageBillingCycleV2 = {
    startDate?: string;
    endDate?: string;
    dailyDataUsage?: Array<DataUsageDailyV2> | null;
    overageLines?: Array<DataUsageOverageLine> | null;
    dataPoolUsage?: Array<DataPoolUsagePublicResponse> | null;
    totalPriorityGB?: number;
    totalStandardGB?: number;
    totalOptInPriorityGB?: number;
    totalNonBillableGB?: number;
};


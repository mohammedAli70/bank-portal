/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataBucketType } from './DataBucketType';
import type { DataPoolUsagePublicResponse } from './DataPoolUsagePublicResponse';
import type { DataUsageOverageLine } from './DataUsageOverageLine';
export type DataServicePlan = {
    isoCurrencyCode?: string | null;
    isMobilePlan?: boolean | null;
    activeFrom?: string | null;
    subscriptionActiveFrom?: string | null;
    subscriptionEndDate?: string | null;
    overageName?: string | null;
    overageDescription?: string | null;
    isOptedIntoOverage?: boolean;
    overageLineDeactivatedDate?: string | null;
    overageLine?: DataUsageOverageLine;
    dataPoolUsage?: DataPoolUsagePublicResponse | null;
    productId: string;
    usageLimitGB?: number;
    dataCategoryMapping: Record<string, DataBucketType>;
};


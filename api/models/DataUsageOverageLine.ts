/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataBucketType } from './DataBucketType';
import type { DataOverageType } from './DataOverageType';
export type DataUsageOverageLine = {
    restricted?: DataBucketType;
    unrestricted?: DataBucketType;
    pricePerGB?: number;
    usageLimitGB?: number;
    overageAmountGB?: number;
    consumedAmountGB?: number;
    overagePrice?: number;
    productId?: string | null;
    dataOverageType?: DataOverageType;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ProductAttributesDto } from './ProductAttributesDto';
export type StarlinkSubscriptionDto = {
    subscriptionReferenceId?: string | null;
    productId?: string | null;
    delayedProductId?: string | null;
    delayedDataPoolId?: string | null;
    startDate?: string | null;
    endDate?: string | null;
    dataOverageExpires?: string | null;
    addonProductIds?: Array<string | null> | null;
    subscriptionClass?: string | null;
    ipv4PolicyCgnatBypassFromUserValue?: boolean | null;
    active?: boolean | null;
    canChangeService?: boolean | null;
    canResumeService?: boolean | null;
    pendingActivation?: boolean | null;
    currentlyOptedIn?: boolean | null;
    isPaused?: boolean | null;
    isSuspended?: boolean | null;
    isStandby?: boolean | null;
    isStandbyPending?: boolean | null;
    productDescription?: string | null;
    productAttributes?: ProductAttributesDto | null;
    archivedStartDate?: string | null;
    disablementReason?: string | null;
    dataPoolId?: string | null;
    latestOptInPeriod?: string | null;
};


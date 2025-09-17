/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ServiceAddressDto } from './ServiceAddressDto';
import type { StarlinkSubscriptionDto } from './StarlinkSubscriptionDto';
import type { SubscriptionDto } from './SubscriptionDto';
import type { UserTerminalDto } from './UserTerminalDto';
export type ContentDto = {
    serviceLineNumber?: string | null;
    depositType?: any;
    conversionDate?: string | null;
    nickname?: string | null;
    displayName?: string | null;
    serviceAddress?: ServiceAddressDto | null;
    userTerminals?: Array<UserTerminalDto | null> | null;
    gateways?: Array<any> | null;
    subscription?: StarlinkSubscriptionDto | null;
    subscriptionDetailsInOurSystem?: SubscriptionDto | null;
    isDepositCancelled?: boolean | null;
    aviationMetadata?: any;
    status?: number | null;
    canPauseService?: boolean | null;
};


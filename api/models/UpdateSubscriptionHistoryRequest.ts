/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateSubscriptionHistoryRequest = {
    id?: number;
    subscriptionId?: number | null;
    action?: number | null;
    oldPlanId?: number | null;
    newPlanId?: number | null;
    oldPlanEndDate?: string | null;
    oldPlanEndDateId?: number | null;
    newPlanEndDate?: string | null;
    newPlanStartDate?: string | null;
    oldPlanNewDateId?: number | null;
    oldStatus?: number | null;
    newStatus?: number | null;
    paymentTransactionId?: number | null;
    changeDate?: string | null;
};


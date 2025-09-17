/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchSubscriptionBundleRequest = (PaginationFilter & {
    bundleName?: string | null;
    bundleNameAr?: string | null;
    starlinkProductReferenceId?: string | null;
    description?: string | null;
    starlinkPrice?: number | null;
    price?: number | null;
    durationMonths?: number | null;
    status?: number | null;
});


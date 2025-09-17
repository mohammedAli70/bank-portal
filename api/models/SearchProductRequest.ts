/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchProductRequest = (PaginationFilter & {
    code?: string | null;
    name?: string | null;
    nameAr?: string | null;
    description?: string | null;
    price?: number | null;
    brandId?: number | null;
    productCategoryId?: number | null;
});


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchCityRequest = (PaginationFilter & {
    search?: string | null;
    regionId?: number | null;
    regionName?: string | null;
    regionNameAr?: string | null;
    name?: string | null;
    nameAr?: string | null;
    countryCode?: string | null;
    countryName?: string | null;
    countryNameAr?: string | null;
});


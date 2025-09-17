/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchCustomerRequest = (PaginationFilter & {
    search?: string | null;
    firstName?: string | null;
    middleName?: string | null;
    grandFatherName?: string | null;
    familyName?: string | null;
    customerTypeId?: number | null;
    customerTypeName?: number | null;
    customerTypeNameAr?: number | null;
    nationalityTypeId?: number | null;
    nationalityId?: string | null;
    mobile?: string | null;
    email?: string | null;
    nationalSequenceId?: string | null;
    nationalIdQR?: string | null;
    documentNo?: string | null;
    countryId?: number | null;
    countryName?: string | null;
    countryNameAr?: string | null;
    regionId?: number | null;
    regionName?: string | null;
    regionNameAr?: string | null;
    cityId?: number | null;
    cityName?: string | null;
    cityNameAr?: string | null;
    note?: string | null;
    createdBy?: string | null;
    lastModifiedBy?: string | null;
    fromDate?: string | null;
    toDate?: string | null;
});


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaginationFilter } from './PaginationFilter';
export type SearchPaymentProviderRequest = (PaginationFilter & {
    search?: string | null;
    name?: string | null;
    nameAr?: string | null;
    countryId?: number | null;
    regionId?: number | null;
    cityId?: number | null;
    address?: string | null;
    telephone?: string | null;
    mobile?: string | null;
    vatNo?: string | null;
    email?: string | null;
    website?: string | null;
    contactName?: string | null;
    contactMobile?: string | null;
    contactEmail?: string | null;
    note?: string | null;
    bankName?: string | null;
    bankRecipentName?: string | null;
    bankAccountNo?: string | null;
    dealingDate?: string | null;
    status?: number | null;
});


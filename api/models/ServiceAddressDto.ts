/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { GeoLocationDto } from './GeoLocationDto';
export type ServiceAddressDto = {
    addressReferenceId?: string | null;
    addressType?: string | null;
    addressLines?: Array<string | null> | null;
    locality?: string | null;
    administrativeArea?: string | null;
    administrativeAreaCode?: string | null;
    region?: string | null;
    regionCode?: string | null;
    postalCode?: string | null;
    formattedAddress?: string | null;
    expectedServiceDate?: string | null;
    validationBypass?: boolean | null;
    geoLocation?: GeoLocationDto | null;
    nickname?: string | null;
};


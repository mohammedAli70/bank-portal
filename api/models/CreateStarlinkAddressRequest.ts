/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type CreateStarlinkAddressRequest = {
    addressLines?: Array<string>;
    locality?: string | null;
    administrativeArea?: string | null;
    administrativeAreaCode?: string;
    region?: string | null;
    regionCode?: string;
    postalCode?: string | null;
    metadata?: string;
    formattedAddress?: string;
    latitude?: number;
    longitude?: number;
};


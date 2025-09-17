/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type UpdateStarlinkAddressRequest = {
    addressReferenceId?: string;
    addressLines?: Array<string> | null;
    locality?: string | null;
    administrativeArea?: string | null;
    administrativeAreaCode?: string | null;
    region?: string | null;
    regionCode?: string | null;
    postalCode?: string | null;
    metadata?: string | null;
    formattedAddress?: string | null;
    latitude: number;
    longitude: number;
};


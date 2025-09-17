/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RegionCountryDto } from './RegionCountryDto';
export type RegionDto = {
    id?: number;
    countryId?: number;
    countryNameAr?: string | null;
    name?: string;
    nameAr?: string;
    latitude?: number;
    longitude?: number;
    mapZoom?: number;
    countryCode?: string | null;
    mobileRegex?: string | null;
    country?: RegionCountryDto;
};


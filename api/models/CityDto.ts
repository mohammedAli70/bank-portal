/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CityRegionDto } from './CityRegionDto';
export type CityDto = {
    id?: number;
    regionId?: number;
    regionNameAr?: string | null;
    name?: string | null;
    nameAr?: string | null;
    latitude?: number;
    longitude?: number;
    mapZoom?: number;
    countryCode?: string | null;
    mobileRegex?: string | null;
    region?: CityRegionDto;
    regionCountry?: CityRegionDto;
};


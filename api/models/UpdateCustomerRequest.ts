/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Gender } from './Gender';
export type UpdateCustomerRequest = {
    id?: number;
    customerTypeId?: number;
    firstName?: string | null;
    middleName?: string | null;
    grandFatherName?: string | null;
    familyName?: string | null;
    gender?: Gender | null;
    occupation?: string | null;
    nationality?: string | null;
    nationalityTypeId?: number | null;
    nationalityId?: string | null;
    nationalIdIssueDate?: string | null;
    issuePlace?: string | null;
    nationalIdExpiryDate?: string | null;
    mobile?: string;
    email?: string | null;
    countryId?: number;
    regionId?: number;
    cityId?: number;
    residency?: string | null;
    companyName?: string | null;
    filed?: string | null;
    ownerName?: string | null;
    licesnseNo?: string | null;
    licesnseType?: string | null;
    licenseIssueDate?: string | null;
    licenseIssuePlace?: string | null;
    licenseExpiryDate?: string | null;
    address?: string | null;
    nameOfAuthorizedPerson?: string | null;
    titleofAuthorizedPerson?: string | null;
    nationalTypeIdofAuthorizedPerson?: number | null;
    naionalIdofAuthorizedPerson?: string | null;
    mobileOfAuthorizedPerson?: string | null;
    telephone?: string | null;
    street?: string | null;
    landMark?: string | null;
    birthDay?: string | null;
    neighborhood?: string | null;
    note?: string | null;
};


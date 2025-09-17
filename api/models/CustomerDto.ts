/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerAttachmentDto } from './CustomerAttachmentDto';
import type { Gender } from './Gender';
import type { SubscriptionDto } from './SubscriptionDto';
export type CustomerDto = {
    id?: number;
    customerTypeId?: number;
    customerTypeName?: string | null;
    customerTypeNameAr?: string | null;
    customerFullName?: string;
    firstName?: string | null;
    middleName?: string | null;
    grandFatherName?: string | null;
    familyName?: string | null;
    gender?: Gender | null;
    genderName?: string | null;
    birthDay?: string | null;
    occupation?: string | null;
    nationality?: string | null;
    nationalityTypeId?: number | null;
    nationalityTypeName?: string | null;
    nationalityTypeNameAr?: string | null;
    nationalityId?: string | null;
    nationalIdIssueDate?: string | null;
    issuePlace?: string | null;
    nationalIdExpiryDate?: string | null;
    mobile?: string;
    email?: string | null;
    countryId?: number;
    countryName?: string | null;
    countryNameAr?: string | null;
    regionId?: number;
    regionName?: string | null;
    regionNameAr?: string | null;
    cityId?: number;
    cityName?: string | null;
    cityNameAr?: string | null;
    residency?: string | null;
    companyName?: string | null;
    filed?: string | null;
    ownerName?: string | null;
    licesnseType?: string | null;
    licesnseNo?: string | null;
    licenseIssueDate?: string | null;
    licenseIssuePlace?: string | null;
    licenseExpiryDate?: string | null;
    address?: string | null;
    neighborhood?: string | null;
    nameOfAuthorizedPerson?: string | null;
    titleofAuthorizedPerson?: string | null;
    nationalTypeIdofAuthorizedPerson?: number | null;
    naionalIdofAuthorizedPerson?: string | null;
    mobileOfAuthorizedPerson?: string | null;
    telephone?: string | null;
    street?: string | null;
    landMark?: string | null;
    note?: string | null;
    createdBy?: string | null;
    subscriptions?: Array<SubscriptionDto> | null;
    totalSubscriptions?: number;
    customerAttachments?: Array<CustomerAttachmentDto> | null;
};


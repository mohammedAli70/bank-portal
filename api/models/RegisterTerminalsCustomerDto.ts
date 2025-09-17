/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerAttachmentDto } from './CustomerAttachmentDto';
import type { RegisterTerminalDto } from './RegisterTerminalDto';
export type RegisterTerminalsCustomerDto = {
    id?: number;
    firstName?: string;
    middleName?: string | null;
    grandFatherName?: string | null;
    familyName?: string | null;
    customerFullName?: string | null;
    customerTypeId?: number;
    customerTypeName?: string | null;
    customerTypeNameAr?: string | null;
    nationalityTypeId?: number;
    nationalityTypeName?: string | null;
    nationalityTypeNameAr?: string | null;
    nationalityId?: string;
    mobile?: string;
    email?: string | null;
    nationalSequenceId?: string | null;
    nationalIdQR?: string | null;
    documentNo?: string | null;
    companyName?: string | null;
    countryId?: number;
    countryName?: string | null;
    countryNameAr?: string | null;
    regionId?: number;
    regionName?: string | null;
    regionNameAr?: string | null;
    cityId?: number;
    cityName?: string | null;
    cityNameAr?: string | null;
    note?: string | null;
    totalRegisterTerminals?: number;
    registerTerminals?: Array<RegisterTerminalDto> | null;
    attachments?: Array<CustomerAttachmentDto> | null;
};


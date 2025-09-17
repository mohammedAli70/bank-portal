/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Address } from './Address';
import type { Email } from './Email';
import type { Name } from './Name';
import type { Org } from './Org';
import type { Phone } from './Phone';
import type { Url } from './Url';
export type ContactMessage = {
    addresses?: Array<Address>;
    birthday?: string;
    emails?: Array<Email>;
    name?: Name;
    org?: Org;
    phones?: Array<Phone>;
    urls?: Array<Url>;
};


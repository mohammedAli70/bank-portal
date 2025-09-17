/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddressResponsePaginated } from './AddressResponsePaginated';
import type { ValidationResult } from './ValidationResult';
export type AddressResponsePaginatedServiceResponse = {
    errors?: Array<ValidationResult> | null;
    warnings?: Array<ValidationResult> | null;
    information?: Array<string> | null;
    isValid?: boolean;
    content?: AddressResponsePaginated;
};


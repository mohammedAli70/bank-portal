/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddressResponse } from './AddressResponse';
import type { ValidationResult } from './ValidationResult';
export type AddressResponseServiceResponse = {
    errors?: Array<ValidationResult> | null;
    warnings?: Array<ValidationResult> | null;
    information?: Array<string> | null;
    isValid?: boolean;
    content?: AddressResponse | null;
};


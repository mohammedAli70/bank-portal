/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RouterConfigResponse } from './RouterConfigResponse';
import type { ValidationResult } from './ValidationResult';
export type RouterConfigResponseServiceResponse = {
    errors?: Array<ValidationResult> | null;
    warnings?: Array<ValidationResult> | null;
    information?: Array<string> | null;
    isValid?: boolean;
    content?: RouterConfigResponse | null;
};


/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FileUploadRequest } from './FileUploadRequest';
export type UpdateProfileRequest = {
    id?: number;
    identityId?: string;
    firstName?: string;
    lastName?: string;
    email?: string | null;
    mobile?: string | null;
    image?: FileUploadRequest | null;
};


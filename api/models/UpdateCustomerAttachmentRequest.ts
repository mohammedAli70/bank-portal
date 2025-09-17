/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FileUploadRequest } from './FileUploadRequest';
export type UpdateCustomerAttachmentRequest = {
    id?: number;
    customerId?: number | null;
    name?: string | null;
    deleteCurrentAttachment?: boolean;
    attachment?: FileUploadRequest | null;
    description?: string | null;
};


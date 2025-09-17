/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FileUploadRequest } from './FileUploadRequest';
export type UpdateOrderAttachmentRequest = {
    id?: number;
    orderId?: number | null;
    deleteCurrentAttachment?: boolean;
    attachment?: FileUploadRequest | null;
};


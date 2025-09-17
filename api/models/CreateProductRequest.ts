/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FileUploadRequest } from './FileUploadRequest';
export type CreateProductRequest = {
    code?: string;
    name?: string;
    nameAr?: string;
    description?: string | null;
    price?: number;
    brandId?: number | null;
    productCategoryId?: number;
    image?: FileUploadRequest | null;
};


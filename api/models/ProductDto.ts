/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ProductBrandDto } from './ProductBrandDto';
import type { ProductProductCategoryDto } from './ProductProductCategoryDto';
export type ProductDto = {
    id?: number;
    code?: string;
    name?: string;
    nameAr?: string;
    description?: string | null;
    price?: number;
    brandId?: number | null;
    productCategoryId?: number;
    imagePath?: string | null;
    brand?: ProductBrandDto | null;
    productCategory?: ProductProductCategoryDto | null;
};


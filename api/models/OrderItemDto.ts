/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AddressResponse } from './AddressResponse';
export type OrderItemDto = {
    id?: number;
    subscriptionBundleId?: number | null;
    subscriptionBundleBundleName?: string | null;
    subscriptionBundleBundleNameAr?: string | null;
    subscriptionBundlePrice?: number | null;
    productId?: number | null;
    productName?: string | null;
    productNameAr?: string | null;
    productPrice?: number | null;
    terminalId?: number | null;
    terminalKitSerialNumber?: string | null;
    terminalWarehouseNameAr?: string | null;
    address?: AddressResponse | null;
    totalPrice?: number;
    qty?: number;
};


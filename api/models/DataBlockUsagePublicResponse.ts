/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DataBlockType } from './DataBlockType';
export type DataBlockUsagePublicResponse = {
    startDateUtc?: string | null;
    expirationDateUtc?: string | null;
    totalAmountGB?: number;
    consumedAmountGB?: number;
    perBlockAmountGB?: number;
    dataBlockType?: DataBlockType;
    productId?: string | null;
    blocksCount?: number;
    perBlockPrice?: number;
    totalPrice?: number;
    isoCurrencyCode?: string | null;
};


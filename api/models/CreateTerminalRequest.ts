/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TerminlaKits } from './TerminlaKits';
export type CreateTerminalRequest = {
    productId?: number;
    fromAgentId?: number | null;
    fromBranchId?: number | null;
    fromWarehouseId?: number | null;
    refe?: string | null;
    note?: string | null;
    type?: number;
    purchaseDate?: string | null;
    terminlaKits?: Array<TerminlaKits>;
};


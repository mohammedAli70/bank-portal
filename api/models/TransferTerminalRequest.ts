/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TerminlaKits } from './TerminlaKits';
export type TransferTerminalRequest = {
    productId?: number;
    fromBranchId?: number | null;
    fromAgentId?: number | null;
    fromWarehouseId?: number | null;
    toAgentId?: number | null;
    toBranchId?: number | null;
    toWarehouseId?: number | null;
    note?: string | null;
    purchaseDate?: string | null;
    terminlaKits?: Array<TerminlaKits>;
};


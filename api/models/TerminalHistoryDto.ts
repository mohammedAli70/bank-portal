/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TerminalHistoryEventType } from './TerminalHistoryEventType';
export type TerminalHistoryDto = {
    id?: number;
    terminalId?: number;
    terminalKitSerialNumber?: string | null;
    eventDate?: string;
    eventDateId?: number;
    eventType?: TerminalHistoryEventType;
    fromWarehouseId?: number | null;
    fromWarehouseName?: string | null;
    fromWarehouseNameAr?: string | null;
    fromBranchId?: number | null;
    fromBranchName?: string | null;
    fromBranchNameAr?: string | null;
    fromAgentId?: number | null;
    fromAgentName?: string | null;
    fromAgentNameAr?: string | null;
    toWarehouseId?: number | null;
    toWarehouseName?: string | null;
    toWarehouseNameAr?: string | null;
    toBranchId?: number | null;
    toBranchName?: string | null;
    toBranchNameAr?: string | null;
    toAgentId?: number | null;
    toAgentName?: string | null;
    toAgentNameAr?: string | null;
    note?: string | null;
    createdBy?: string | null;
    createdDate?: string;
};


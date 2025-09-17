/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { RegisterKitDto } from './RegisterKitDto';
export type CreateRegisterTerminalRequest = {
    customerId?: number;
    branchId?: number | null;
    agentId?: number | null;
    terminals?: Array<RegisterKitDto>;
    refe?: string | null;
    note?: string | null;
};


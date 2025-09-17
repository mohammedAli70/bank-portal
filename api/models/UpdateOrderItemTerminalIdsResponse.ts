/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OrderItemTerminalResultDto } from './OrderItemTerminalResultDto';
export type UpdateOrderItemTerminalIdsResponse = {
    success?: boolean;
    message?: string | null;
    failedItems?: Array<OrderItemTerminalResultDto>;
    processedItems?: Array<OrderItemTerminalResultDto>;
};


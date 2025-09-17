/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OrderItemDto } from './OrderItemDto';
export type UpdateOrderRequest = {
    id?: number;
    code?: number | null;
    customerId?: number | null;
    agentId?: number | null;
    branchId?: number | null;
    warehouseId?: number | null;
    orderDate?: string | null;
    orderDateId?: number | null;
    type?: number | null;
    status?: number | null;
    orderItems?: Array<OrderItemDto>;
};


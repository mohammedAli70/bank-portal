/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OrderItemDto } from './OrderItemDto';
export type CreateOrderRequest = {
    code?: number;
    customerId?: number;
    agentId?: number | null;
    branchId?: number | null;
    warehouseId?: number | null;
    orderDate?: string;
    type?: number;
    status?: number;
    orderItems?: Array<OrderItemDto>;
};


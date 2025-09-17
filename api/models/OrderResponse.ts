/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OrderItemDto } from './OrderItemDto';
export type OrderResponse = {
    customerId?: number;
    customerFullName?: string;
    orderId?: number;
    paymentCode?: string | null;
    code?: number;
    date?: string;
    total?: number;
    status?: number;
    statusName?: string;
    type?: number;
    typeName?: string;
    orderItems?: Array<OrderItemDto>;
};


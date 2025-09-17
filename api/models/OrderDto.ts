/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CustomerDto } from './CustomerDto';
import type { OrderAttachmentDto } from './OrderAttachmentDto';
import type { OrderItemDto } from './OrderItemDto';
import type { OrderStatus } from './OrderStatus';
import type { OrderType } from './OrderType';
import type { PaymentTransactionDto } from './PaymentTransactionDto';
export type OrderDto = {
    code?: number;
    id?: number;
    customerId?: number;
    customerFirstName?: string | null;
    customerMiddleName?: string | null;
    customerGrandFatherName?: string | null;
    customerFamilyName?: string | null;
    customerCompanyName?: string | null;
    customerFullName?: string;
    customerCustomerTypeId?: number;
    customerCustomerTypeName?: string | null;
    customerCustomerTypeNameAr?: string | null;
    customerCountryId?: number;
    customerCountryName?: string | null;
    customerCountryNameAr?: string | null;
    customerRegionId?: number;
    customerRegionName?: string | null;
    customerRegionNameAr?: string | null;
    customerCityId?: number;
    customerCityName?: string | null;
    customerCityNameAr?: string | null;
    agentId?: number | null;
    agentName?: string | null;
    agentNameAr?: string | null;
    branchId?: number | null;
    branchName?: string | null;
    branchNameAr?: string | null;
    warehouseId?: number | null;
    warehouseName?: string | null;
    warehouseNameAr?: string | null;
    orderDate?: string;
    createdBy?: string | null;
    orderDateId?: number;
    status?: OrderStatus;
    statusName?: string;
    attachment?: string | null;
    paymentCode?: number;
    orderAttachments?: Array<OrderAttachmentDto> | null;
    total?: number;
    count?: number;
    type?: OrderType;
    typeName?: string;
    orderItemsExportString?: string;
    customer?: CustomerDto | null;
    paymentTransactions?: Array<PaymentTransactionDto> | null;
    orderItems?: Array<OrderItemDto>;
};


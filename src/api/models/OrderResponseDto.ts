/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OrderItemDto } from './OrderItemDto';
export type OrderResponseDto = {
    orderId?: string;
    customerId?: string;
    totalAmount?: number;
    orderDate?: string;
    items?: Array<OrderItemDto>;
    status?: string;
};


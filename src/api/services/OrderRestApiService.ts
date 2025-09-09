/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OrderCreatedResponse } from '../models/OrderCreatedResponse';
import type { OrderRequestDto } from '../models/OrderRequestDto';
import type { OrderResponseDto } from '../models/OrderResponseDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class OrderRestApiService {
    /**
     * @param requestBody
     * @returns OrderCreatedResponse OK
     * @throws ApiError
     */
    public static createOrder(
        requestBody: OrderRequestDto,
    ): CancelablePromise<OrderCreatedResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/orders',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param id
     * @returns OrderResponseDto OK
     * @throws ApiError
     */
    public static getOrder(
        id: string,
    ): CancelablePromise<OrderResponseDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/orders/{id}',
            path: {
                'id': id,
            },
        });
    }
}

/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PaymentCreatedResponse } from '../models/PaymentCreatedResponse';
import type { PaymentRequestDto } from '../models/PaymentRequestDto';
import type { PaymentResponseDto } from '../models/PaymentResponseDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class PaymentRestApiService {
    /**
     * @param requestBody
     * @returns PaymentCreatedResponse OK
     * @throws ApiError
     */
    public static createPayment(
        requestBody: PaymentRequestDto,
    ): CancelablePromise<PaymentCreatedResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/payments',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @returns PaymentResponseDto OK
     * @throws ApiError
     */
    public static getPayment(): CancelablePromise<PaymentResponseDto> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/payments/{id}',
        });
    }
}

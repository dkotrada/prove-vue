/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ProductCreatedResponse } from '../models/ProductCreatedResponse';
import type { ProductRequestDto } from '../models/ProductRequestDto';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class InventoryRestApiService {
    /**
     * @param requestBody
     * @returns ProductCreatedResponse OK
     * @throws ApiError
     */
    public static createProduct(
        requestBody: ProductRequestDto,
    ): CancelablePromise<ProductCreatedResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/products',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}

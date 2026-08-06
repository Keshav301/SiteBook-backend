import { type Response } from 'express';

export interface ApiResponse<T = any> {
    success: boolean;
    message?: string | undefined;
    data?: T | undefined;
    error?: any;
}

export const sendSuccess = <T>(
    res: Response,
    statusCode: number,
    data: T,
    message?: string
) => {
    const response: ApiResponse<T> = {
        success: true,
        message,
        data,
    };
    return res.status(statusCode).json(response);
};

export const sendError = (
    res: Response,
    statusCode: number,
    message: string,
    error?: any
) => {
    const response: ApiResponse = {
        success: false,
        message,
        error,
    };
    return res.status(statusCode).json(response);
};

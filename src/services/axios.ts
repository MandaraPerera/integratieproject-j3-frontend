import axios, {type AxiosError} from "axios";
import type {ApiErrorBody, AppError} from "@/model";

export const api = axios.create({baseURL: "/api"})

export function setAuthToken(token?: string) {
    if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    else delete api.defaults.headers.common["Authorization"];
}

api.interceptors.response.use(
    response => response,
    error => Promise.reject(toAppError(error))
)

function toAppError(error: unknown): AppError {
    if (axios.isAxiosError(error)) {
        const ax = error as AxiosError<ApiErrorBody>

        if (ax.response?.data) {
            return {
                kind: "api",
                status: ax.response.status,
                code: ax.response.data.error,
                message: ax.response.data.message,
                timestamp: ax.response.data.timestamp
            }
        }

        if (ax.request) return {kind: "network", message: "Network error (no response)"}
        return {kind: "unknown", message: ax.message}
    }
    return {kind: "unknown", message: "Unknown error"}
}
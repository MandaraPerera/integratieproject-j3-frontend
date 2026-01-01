export type ApiErrorBody = {
    message: string
    error: string
    timestamp: string
}

export type AppError =
    | { kind: "api"; status: number; code: string; message: string; timestamp?: string }
    | { kind: "network"; message: string }
    | { kind: "unknown"; message: string }
/// <reference types="vite/client" />

import type {RuntimeConfig} from "@/config";

declare global {
    interface GlobalThis {
        __RUNTIME_CONFIG__?: RuntimeConfig;
    }
}

export {};
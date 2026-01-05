/// <reference types="vite/client" />

import type {RuntimeConfig} from "@/config";

// environment variabelen in docker runtime
declare global {
    interface GlobalThis {
        __RUNTIME_CONFIG__?: RuntimeConfig;
    }
}

export {};
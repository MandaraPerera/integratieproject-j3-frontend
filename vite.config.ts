import * as path from "path";
import react from '@vitejs/plugin-react'
import {defineConfig} from 'vite'
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
        plugins: [
            react({
                babel: {
                    plugins: [['babel-plugin-react-compiler', {compilationMode: 'infer'}]]
                }
            }),
            tsconfigPaths()
        ],
        resolve: {
            alias: {
                "@": path.resolve(__dirname, "src")
            }
        },
        server: {
            headers: {
                'Cache-Control': 'public, max-age=2592000' //1 month
            },
            host: true,
            port: 5173,
            proxy: {
                '/api': {
                    target: 'http://localhost:8081',
                }
            },
            allowedHosts: ["host.docker.internal"],
        }
    }
)

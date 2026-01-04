import * as fs from "fs";
import * as path from "path";
import react from '@vitejs/plugin-react'
import type {Plugin} from 'vite'
import {defineConfig} from 'vite'
import tsconfigPaths from "vite-tsconfig-paths";

function generateSitemapXml(baseUrl: string): string {
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>${baseUrl}/</loc>
        <description>Home page with game catalog overview.</description>
        <requiresAuth>false</requiresAuth>
    </url>
    <url>
        <loc>${baseUrl}/profile</loc>
        <description>View and edit your personal profile.</description>
        <requiresAuth>true</requiresAuth>
    </url>
    <url>
        <loc>${baseUrl}/friends</loc>
        <description>Manage friend list and requests.</description>
        <requiresAuth>true</requiresAuth>
    </url>
    <url>
        <loc>${baseUrl}/game/:gameId</loc>
        <description>Direct link to a specific game detail page.</description>
        <requiresAuth>true</requiresAuth>
        <isTemplate>true</isTemplate>
    </url>
    <url>
        <loc>${baseUrl}/game-session/:sessionId</loc>
        <description>Join an active game session.</description>
        <requiresAuth>true</requiresAuth>
        <isTemplate>true</isTemplate>
    </url>
    <url>
        <loc>${baseUrl}/lobby/:lobbyId</loc>
        <description>Join a specific multiplayer lobby.</description>
        <requiresAuth>true</requiresAuth>
        <isTemplate>true</isTemplate>
    </url>
</urlset>`;
}

function sitemapPlugin(): Plugin {
    return {
        name: 'sitemap',
        configureServer(server) {
            server.middlewares.use('/sitemap.xml', (req, res, next) => {
                if (req.method === 'GET') {
                    const socket = req.socket as { encrypted?: boolean } | undefined;
                    const protocol = req.headers['x-forwarded-proto'] || socket?.encrypted ? 'https' : 'http';
                    const host = req.headers.host || 'localhost:5173';
                    const baseUrl = `${protocol}://${host}`;
                    const xml = generateSitemapXml(baseUrl);
                    res.setHeader('Content-Type', 'application/xml');
                    res.end(xml);
                } else {
                    next();
                }
            });
        },
        configurePreviewServer(server) {
            server.middlewares.use('/sitemap.xml', (req, res, next) => {
                if (req.method === 'GET') {
                    const socket = req.socket as { encrypted?: boolean } | undefined;
                    const protocol = req.headers['x-forwarded-proto'] || socket?.encrypted ? 'https' : 'http';
                    const host = req.headers.host || 'localhost:4173';
                    const baseUrl = `${protocol}://${host}`;
                    const xml = generateSitemapXml(baseUrl);
                    res.setHeader('Content-Type', 'application/xml');
                    res.end(xml);
                } else {
                    next();
                }
            });
        },
        writeBundle() {
            const baseUrl = process.env.VITE_BASE_URL || "";
            const xml = generateSitemapXml(baseUrl);
            const outDir = path.resolve(__dirname, 'dist');
            const sitemapPath = path.join(outDir, 'sitemap.xml');
            fs.writeFileSync(sitemapPath, xml, 'utf-8');
            console.log('Generated sitemap.xml at:', sitemapPath);
        }
    };
}

export default defineConfig({
    plugins: [
        react({
            babel: {
                plugins: [['babel-plugin-react-compiler', {compilationMode: 'infer'}]]
            }
        }), 
        tsconfigPaths(),
        sitemapPlugin()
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
        host: "0.0.0.0",
        port: 5173,
        proxy: {
            '/api': {
                target: 'http://localhost:8081',
            }
        }
    }
})

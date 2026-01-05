# BUILD STAGE
FROM node:22 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build


# RUNTIME STAGE
FROM nginx:stable-alpine

RUN apk add --no-cache gettext

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

RUN cat > /usr/share/nginx/html/runtime-config.template.js <<'EOF'
globalThis.__RUNTIME_CONFIG__ = {
  VITE_KC_URL: "${VITE_KC_URL}",
  VITE_KC_REALM: "${VITE_KC_REALM}",
  VITE_KC_CLIENT_ID: "${VITE_KC_CLIENT_ID}",
  VITE_BASE_URL: "${VITE_BASE_URL}",
  VITE_SITEMAP_INGEST_URL: "${VITE_SITEMAP_INGEST_URL}"
};
EOF

RUN cat > /docker-entrypoint.d/99-runtime-config.sh <<'EOF'
#!/bin/sh
set -eu
envsubst < /usr/share/nginx/html/runtime-config.template.js > /usr/share/nginx/html/runtime-config.js
EOF

RUN sed -i 's/\r$//' /docker-entrypoint.d/99-runtime-config.sh \
  && chmod +x /docker-entrypoint.d/99-runtime-config.sh

# Ensure index.html loads runtime-config.js (only if not already there)
RUN if ! grep -q 'runtime-config.js' /usr/share/nginx/html/index.html; then \
      sed -i 's|</head>|  <script src="/runtime-config.js"></script>\n</head>|' /usr/share/nginx/html/index.html; \
    fi

EXPOSE 80
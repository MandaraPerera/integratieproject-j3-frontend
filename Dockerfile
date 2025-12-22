# BUILD STAGE
FROM node:22 AS builder

ARG VITE_KC_URL=/auth
ARG VITE_KC_REALM=game-platform
ARG VITE_KC_CLIENT_ID=react-frontend

ENV VITE_KC_URL=$VITE_KC_URL
ENV VITE_KC_REALM=$VITE_KC_REALM
ENV VITE_KC_CLIENT_ID=$VITE_KC_CLIENT_ID

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


# RUNTIME STAGE
FROM nginx:stable-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
# GameInfo Platform Frontend

## 1. Development

1. `npm install`
2. `npm run dev`

## 2. Production

### 2.1. Environment variables

Creëer `.env` op basis van `.env.example`. Vul de lege variabelen in en pas indien nodig velden aan.

### 2.2. Images

Benodigde images:

Build de images uit de andere repositories of haal ze op uit de registry.

| Repo                      | Commando                                      |
|---------------------------|-----------------------------------------------|
| platform-service-frontend | `docker build -t platform-service-frontend .` |
| platform-service-backend  | `docker build -t platform-service-backend .`  |
| keycloak-idp              | `docker build -t keycloak-idp .`              |

### 2.3. Start

Run `docker compose up` in de root van dit project.
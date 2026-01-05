# Game Platform Frontend

## 1. Development

1. Creëer `.env` op basis van `.env.example`. Pas indien nodig velden aan.
2. `npm install`
3. `npm run dev`

## 2. Production

1. Creëer `.env` op basis van `.env.example`. Pas indien nodig velden aan.
2. `docker build -t platform-service-frontend .`

## 3. Conventies

### 3.1. Types

- Generieke types staan in `src/model`, deze komen overeen met DTO's in de backend.
- Enums staan in `src/model/enum`. We gebruiken een `const`-object met een afgeleid type zodat de toegestane waarden en
  het TypeScript-type altijd overeen komen. In tegenstelling tot `enum` geeft dit geen extra runtime-code en werkt het
  meestal beter met bundlers en moderne TypeScript-toolchains.
- Request/response types staan in `src/model/api` en weerspiegelen de request en response records van de backend.
  Deze worden gebruikt om zeker te zijn dat in componenten enkel de beschikbare attributen worden gebruikt.

### 3.2. Notes

- De folder `src/components/ui` en zijn bestanden worden aangeleverd door het component framework Chakra-UI. De naam van
  deze folder en files niet wijzigen.
- queryKeys staan gecentraliseerd in `src/utils/queryKeys.ts`.
- Environment variabelen staan in `src/config/runtime-config.ts` en `src/config/runtime.types.ts`.
- Flow van data: api -> hook -> component.
    - Api calls enkel via hooks.
    - Components spreken enkel hooks aan.
  
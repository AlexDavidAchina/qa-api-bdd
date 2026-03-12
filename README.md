# 🥒 QA API BDD Portfolio — Cucumber + Playwright + TypeScript

[![Cucumber Tests](https://github.com/YOUR_USERNAME/qa-api-bdd-portfolio/actions/workflows/cucumber.yml/badge.svg)](https://github.com/YOUR_USERNAME/qa-api-bdd-portfolio/actions/workflows/cucumber.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Framework de pruebas API con BDD usando **Cucumber + Gherkin + Playwright** sobre [The Movie Database API](https://www.themoviedb.org/documentation/api).

---

## Estructura

```
qa-api-bdd-portfolio/
├── .github/workflows/cucumber.yml   # CI/CD pipeline
├── features/                        # Escenarios en Gherkin
│   ├── movies/peliculas.feature
│   ├── search/busqueda.feature
│   └── auth/autenticacion.feature
├── src/
│   ├── steps/                       # Implementación de pasos
│   │   ├── comunes.steps.ts
│   │   ├── peliculas.steps.ts
│   │   ├── busqueda.steps.ts
│   │   └── autenticacion.steps.ts
│   └── support/mundo.ts             # World context compartido
├── utils/
│   ├── apiClient.ts                 # Cliente HTTP centralizado
│   ├── config.ts                    # Carga de variables de entorno
│   └── tipos.ts                     # Tipos TypeScript para TMDB
├── .env.example                     # Template de variables de entorno
└── cucumber.config.js
```

---

## Setup

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env
# Editar .env y agregar tu TMDB_API_KEY
# Obtén tu key gratis en: https://www.themoviedb.org/settings/api

# 3. Correr los tests
npm test                  # todos
npm run test:smoke        # solo smoke
npm run test:movies       # solo películas
npm run test:search       # solo búsqueda
npm run test:auth         # solo autenticación
```

## GitHub Actions — Secret requerido

Agrega tu API key como secret en tu repositorio:
`Settings → Secrets → Actions → New secret → TMDB_API_KEY`

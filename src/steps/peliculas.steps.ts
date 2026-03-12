import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { MundoPrueba } from '../support/mundo.ts';
import { apiClient } from '../../utils/apiClient.ts';
import { Pelicula } from '../../utils/tipos.ts';

// ── When — Peticiones HTTP ───────────────────────────────────

When('hago GET a {string}', async function (this: MundoPrueba, endpoint: string) {
  const respuesta = await apiClient.get(endpoint);
  await this.guardarRespuesta(respuesta);
});

When('hago GET a {string} con parámetro {string} igual a {string}', async function (
  this: MundoPrueba,
  endpoint: string,
  parametro: string,
  valor: string
) {
  const respuesta = await apiClient.get(endpoint, { [parametro]: valor });
  await this.guardarRespuesta(respuesta);
});

When('hago GET a {string} sin parámetros', async function (this: MundoPrueba, endpoint: string) {
  const respuesta = await apiClient.get(endpoint);
  await this.guardarRespuesta(respuesta);
});

// ── When — Paginación ────────────────────────────────────────

When('guardo los IDs de la página 1', function (this: MundoPrueba) {
  const resultados = this.cuerpoRespuesta['results'] as Pelicula[];
  this.contexto['idsPagina1'] = resultados.map(p => p.id);
});

// ── Then — Paginación ────────────────────────────────────────

Then('los IDs de la página 2 no deben coincidir con los de la página 1', function (this: MundoPrueba) {
  const idsPagina1 = this.contexto['idsPagina1'] as number[];
  const resultadosPagina2 = this.cuerpoRespuesta['results'] as Pelicula[];
  const idsPagina2 = resultadosPagina2.map(p => p.id);

  const duplicados = idsPagina2.filter(id => idsPagina1.includes(id));
  expect(duplicados.length, `IDs duplicados entre páginas: ${duplicados.join(', ')}`).toBe(0);
});

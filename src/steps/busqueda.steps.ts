import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { MundoPrueba } from '../support/mundo.ts';
import { apiClient } from '../../utils/apiClient.ts';
import { Pelicula } from '../../utils/tipos.ts';

// ── When — Búsqueda ──────────────────────────────────────────

When('busco la película {string}', async function (this: MundoPrueba, titulo: string) {
  const respuesta = await apiClient.get('/search/movie', { query: titulo });
  await this.guardarRespuesta(respuesta);
});

When('busco la película {string} del año {string}', async function (
  this: MundoPrueba,
  titulo: string,
  anio: string
) {
  const respuesta = await apiClient.get('/search/movie', {
    query: titulo,
    primary_release_year: anio,
  });
  await this.guardarRespuesta(respuesta);
});

When('busco {string} sin autenticación', async function (this: MundoPrueba, titulo: string) {
  this.contexto['endpointSinAuth'] = `/search/movie?query=${encodeURIComponent(titulo)}`;
});

// ── Then — Búsqueda ──────────────────────────────────────────

Then('algún resultado debe contener {string} en el título', function (
  this: MundoPrueba,
  textoBuscado: string
) {
  const resultados = this.cuerpoRespuesta['results'] as Pelicula[];
  expect(Array.isArray(resultados)).toBe(true);

  const hayCoincidencia = resultados.some(p =>
    p.title.toLowerCase().includes(textoBuscado.toLowerCase())
  );

  expect(
    hayCoincidencia,
    `Ningún resultado contiene "${textoBuscado}". Títulos: ${resultados.map(p => p.title).slice(0, 5).join(', ')}`
  ).toBe(true);
});

import { Given, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { MundoPrueba } from '../support/mundo.ts';
import { apiClient } from '../../utils/apiClient.ts';
import { Pelicula, Genero } from '../../utils/tipos.ts';

// ── Given ────────────────────────────────────────────────────

// Verifica que la API responda correctamente antes de cada feature
Given('que la API de TMDB está disponible', async function (this: MundoPrueba) {
  const respuesta = await apiClient.get('/movie/popular');
  expect(
    respuesta.status(),
    'La API de TMDB no está disponible. Verifica tu API key en el archivo .env'
  ).toBe(200);
});

// ── Then — Código de respuesta ───────────────────────────────

Then('el código de respuesta debe ser {int}', function (this: MundoPrueba, codigoEsperado: number) {
  expect(this.respuesta.status()).toBe(codigoEsperado);
});

// ── Then — Propiedades del body ──────────────────────────────

Then('la respuesta debe contener la propiedad {string}', function (this: MundoPrueba, propiedad: string) {
  expect(this.cuerpoRespuesta).toHaveProperty(propiedad);
});

Then('la propiedad {string} debe ser igual a {int}', function (this: MundoPrueba, propiedad: string, valorEsperado: number) {
  expect(this.cuerpoRespuesta[propiedad]).toBe(valorEsperado);
});

Then('la propiedad {string} debe ser igual a {string}', function (this: MundoPrueba, propiedad: string, valorEsperado: string) {
  expect(this.cuerpoRespuesta[propiedad]).toBe(valorEsperado);
});

Then('la propiedad {string} debe ser mayor a {int}', function (this: MundoPrueba, propiedad: string, minimo: number) {
  const valor = this.cuerpoRespuesta[propiedad] as number;
  expect(valor).toBeGreaterThan(minimo);
});

// ── Then — Listas ────────────────────────────────────────────

Then('la lista {string} debe tener al menos {int} elemento', function (this: MundoPrueba, campo: string, minimo: number) {
  const lista = this.cuerpoRespuesta[campo] as unknown[];
  expect(Array.isArray(lista)).toBe(true);
  expect(lista.length).toBeGreaterThanOrEqual(minimo);
});

Then('la lista {string} debe estar vacía', function (this: MundoPrueba, campo: string) {
  const lista = this.cuerpoRespuesta[campo] as unknown[];
  expect(Array.isArray(lista)).toBe(true);
  expect(lista.length).toBe(0);
});

// ── Then — Validación de esquema ─────────────────────────────

Then('cada película en {string} debe tener los campos obligatorios', function (this: MundoPrueba, campo: string) {
  const camposObligatorios: (keyof Pelicula)[] = [
    'id', 'title', 'overview', 'release_date', 'vote_average', 'vote_count', 'popularity',
  ];

  const peliculas = this.cuerpoRespuesta[campo] as Pelicula[];
  expect(Array.isArray(peliculas)).toBe(true);

  peliculas.forEach((pelicula, indice) => {
    camposObligatorios.forEach(campo => {
      expect(pelicula, `La película ${indice} no tiene "${campo}"`).toHaveProperty(campo);
    });
    expect(typeof pelicula.id).toBe('number');
    expect(typeof pelicula.title).toBe('string');
    expect(pelicula.vote_average).toBeGreaterThanOrEqual(0);
    expect(pelicula.vote_average).toBeLessThanOrEqual(10);
  });
});

Then('cada género debe tener {string} y {string}', function (this: MundoPrueba, campo1: string, campo2: string) {
  const generos = this.cuerpoRespuesta['genres'] as Genero[];
  expect(Array.isArray(generos)).toBe(true);

  generos.forEach((genero, indice) => {
    expect(genero, `El género ${indice} no tiene "${campo1}"`).toHaveProperty(campo1);
    expect(genero, `El género ${indice} no tiene "${campo2}"`).toHaveProperty(campo2);
    expect(typeof genero.id).toBe('number');
    expect(typeof genero.name).toBe('string');
  });
});

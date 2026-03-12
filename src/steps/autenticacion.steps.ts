import { Given, When } from '@cucumber/cucumber';
import { request } from '@playwright/test';
import { MundoPrueba } from '../support/mundo.ts';
import { config } from '../../utils/config.ts';
import { apiClient } from '../../utils/apiClient.ts';

// ── Given — Configuración de autenticación ───────────────────

Given('que uso mi API key válida', function (this: MundoPrueba) {
  // La api key válida ya está cargada desde .env
  this.contexto['usarKeyValida'] = true;
});

Given('que no envío API key en la petición', function (this: MundoPrueba) {
  this.contexto['omitirApiKey'] = true;
});

Given('que uso una API key inválida {string}', function (this: MundoPrueba, keyInvalida: string) {
  this.contexto['keyInvalida'] = keyInvalida;
});

// ── When — Peticiones sin autenticación ──────────────────────

When('hago GET a {string} sin autenticación', async function (
  this: MundoPrueba,
  endpoint: string
) {

  const respuesta = await apiClient.get(endpoint, {
    api_key: ''
  });

  await this.guardarRespuesta(respuesta);

});

When('hago GET a {string} con la key inválida', async function (
  this: MundoPrueba,
  endpoint: string
) {

  const keyInvalida = this.contexto['keyInvalida'] as string;

  const respuesta = await apiClient.get(endpoint, {
    api_key: keyInvalida
  });

  await this.guardarRespuesta(respuesta);

});


When('busco a {string} sin autenticación', async function (
  this: MundoPrueba,
  titulo: string
) {

  const respuesta = await apiClient.get('/search/movie', {
    query: titulo,
    api_key: ''
  });

  await this.guardarRespuesta(respuesta);

});
import { request, APIResponse } from '@playwright/test';
import { apiClient } from '../../utils/apiClient.ts';
import { Before, After, setWorldConstructor, World } from '@cucumber/cucumber';

export class MundoPrueba extends World {

  respuesta!: APIResponse;
  cuerpoRespuesta: Record<string, unknown> = {};
  contexto: Record<string, unknown> = {};

  constructor(options: ConstructorParameters<typeof World>[0]) {
    super(options);
  }

  async guardarRespuesta(respuesta: APIResponse): Promise<void> {
    this.respuesta = respuesta;

    try {
      this.cuerpoRespuesta = await respuesta.json();
    } catch {
      this.cuerpoRespuesta = {};
    }
  }
}

setWorldConstructor(MundoPrueba);

Before(async function () {
  await apiClient.inicializar();
});

After(async function () {
  await apiClient.cerrar();
});
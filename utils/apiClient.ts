import { request } from '@playwright/test';
import { config } from './config.ts';

// Cliente HTTP centralizado para TMDB
export class ApiClient {
  private contexto: Awaited<ReturnType<typeof request.newContext>> | null = null;

  async inicializar(): Promise<void> {
    this.contexto = await request.newContext({
      baseURL: config.baseUrl,
      timeout: config.timeoutMs,
      extraHTTPHeaders: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
  }

  async cerrar(): Promise<void> {
    await this.contexto?.dispose();
    this.contexto = null;
  }

private construirUrl(endpoint: string): string {

   console.log("BASE_URL:", config.baseUrl);

  const base = config.baseUrl.replace(/\/$/, '');
  const endpointSeguro = endpoint.replace(/^\//, '');

  return `${base}/3/${endpointSeguro}`;
}

  private construirParams(params: Record<string, string> = {}): Record<string, string> {
    return { api_key: config.apiKey, ...params };
  }

  private get ctx() {
    if (!this.contexto) {
      throw new Error('ApiClient no inicializado. Llama a inicializar() primero.');
    }
    return this.contexto;
  }


async get(endpoint: string, params: Record<string, string> = {}) {

  const finalParams = this.construirParams(params);
  const url = this.construirUrl(endpoint);

  // construir query string para debug
  const query = new URLSearchParams(finalParams).toString();
  const urlCompleta = `${url}?${query}`;

  console.log("BASE_URL:", config.baseUrl);
  console.log("ENDPOINT:", endpoint);
  console.log("URL_FORMADA:", urlCompleta);

  const response = await this.ctx.get(url, {
    params: finalParams,
  });

  console.log("URL_REAL_PLAYWRIGHT:", response.url());
  console.log("STATUS:", response.status());

  return response;
}

  async post(endpoint: string, body: Record<string, unknown>, params: Record<string, string> = {}) {
    return this.ctx.post(endpoint, {
      params: this.construirParams(params),
      data: body,
    });
  }

  async delete(endpoint: string, params: Record<string, string> = {}) {
    return this.ctx.delete(endpoint, {
      params: this.construirParams(params),
    });
  }
}

export const apiClient = new ApiClient();
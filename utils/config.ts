import * as dotenv from 'dotenv';

// Carga las variables del archivo .env
dotenv.config();

// 🔎 DEBUG TEMPORAL
//console.log("TMDB_BASE_URL env:", process.env.TMDB_BASE_URL);
//console.log("config.baseUrl:", process.env.TMDB_BASE_URL ?? 'https://api.themoviedb.org/3');


// Valida que las variables obligatorias existan antes de correr los tests
function requerirVariable(nombre: string): string {
  const valor = process.env[nombre];
  if (!valor) {
    throw new Error(
      `Variable de entorno requerida no encontrada: "${nombre}"\n` +
      `Copia .env.example a .env y completa los valores.`
    );
  }
  return valor;
}

// Configuración central exportada y tipada
export const config = {
  
  baseUrl: process.env.TMDB_BASE_URL ?? 'https://api.themoviedb.org',
  apiKey: requerirVariable('TMDB_API_KEY'),
  entorno: process.env.NODE_ENV ?? 'development',
  timeoutMs: parseInt(process.env.REQUEST_TIMEOUT ?? '10000', 10), 
};

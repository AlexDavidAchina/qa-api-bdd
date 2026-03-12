// Tipos TypeScript para las respuestas de TMDB

// Película individual en resultados de lista o búsqueda
export interface Pelicula {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  poster_path: string | null;
  backdrop_path: string | null;
  genre_ids: number[];
  original_language: string;
  adult: boolean;
}

// Respuesta paginada
export interface RespuestaPaginada<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

// Género de una película
export interface Genero {
  id: number;
  name: string;
}

// Respuesta de error estándar de TMDB
export interface ErrorTMDB {
  status_code: number;
  status_message: string;
  success: boolean;
}

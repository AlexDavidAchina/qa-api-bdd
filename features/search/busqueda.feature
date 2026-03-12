# ─────────────────────────────────────────────────────────────
# Feature: Búsqueda de películas
# API target: The Movie Database (TMDB)
# Endpoint: /search/movie
# ─────────────────────────────────────────────────────────────

@search @regression
Feature: Búsqueda de películas

  Como consumidor de la API de TMDB
  Quiero buscar películas por título
  Para que los usuarios puedan encontrar contenido específico

  Background:
    Given que la API de TMDB está disponible

  # ── Búsqueda exitosa ────────────────────────────────────────

  #@smoke
  Scenario: Buscar película por título exacto
    When busco la película "Inception"
    Then el código de respuesta debe ser 200
    And la lista "results" debe tener al menos 1 elemento
    And algún resultado debe contener "Inception" en el título

  Scenario: Buscar película con título parcial
    When busco la película "Inc"
    Then el código de respuesta debe ser 200
    And la lista "results" debe tener al menos 1 elemento

  Scenario: La búsqueda retorna campos obligatorios en cada resultado
    When busco la película "Matrix"
    Then el código de respuesta debe ser 200
    And cada película en "results" debe tener los campos obligatorios

  Scenario: Los resultados de búsqueda están paginados
    When busco la película "Action"
    Then el código de respuesta debe ser 200
    And la respuesta debe contener la propiedad "total_pages"
    And la respuesta debe contener la propiedad "total_results"

  # ── Búsqueda sin resultados ─────────────────────────────────

  Scenario: Buscar película con título inexistente retorna lista vacía
    When busco la película "xkqzwjvbnmrt12345"
    Then el código de respuesta debe ser 200
    And la propiedad "total_results" debe ser igual a 0
    And la lista "results" debe estar vacía

  # ── Data-driven: múltiples títulos ─────────────────────────

  Scenario Outline: Buscar múltiples películas conocidas
    When busco la película "<titulo>"
    Then el código de respuesta debe ser 200
    And la lista "results" debe tener al menos 1 elemento

    Examples:
      | titulo          |
      | The Godfather   |
      | Pulp Fiction    |
      | The Dark Knight |
      | Interstellar    |
      | Forrest Gump    |

  # ── Parámetros de búsqueda ──────────────────────────────────

  Scenario: Filtrar búsqueda por año de lanzamiento
    When busco la película "Spider-Man" del año "2002"
    Then el código de respuesta debe ser 200
    And la lista "results" debe tener al menos 1 elemento

  Scenario: Búsqueda sin query retorna error de validación
    When hago GET a "/search/movie" sin parámetros
    Then el código de respuesta debe ser 422

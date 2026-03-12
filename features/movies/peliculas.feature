# ─────────────────────────────────────────────────────────────
# Feature: Películas populares y detalle
# API target: The Movie Database (TMDB)
# Endpoint: /movie/popular, /movie/{id}, /genre/movie/list
# ─────────────────────────────────────────────────────────────

@movies @regression
Feature: Películas — Listado y detalle

  Como consumidor de la API de TMDB
  Quiero obtener información de películas
  Para mostrarla en mi aplicación

  Background:
    Given que la API de TMDB está disponible

  # ── Películas populares ─────────────────────────────────────

  #@smoke
  Scenario: Obtener lista de películas populares
    When hago GET a "/movie/popular"
    Then el código de respuesta debe ser 200
    And la respuesta debe contener la propiedad "results"
    And la lista "results" debe tener al menos 1 elemento

  #@smoke
  Scenario: La respuesta de películas populares tiene estructura correcta
    When hago GET a "/movie/popular"
    Then el código de respuesta debe ser 200
    And cada película en "results" debe tener los campos obligatorios

  Scenario: Obtener la segunda página de películas populares
    When hago GET a "/movie/popular" con parámetro "page" igual a "2"
    Then el código de respuesta debe ser 200
    And la propiedad "page" debe ser igual a 2
    And la propiedad "total_pages" debe ser mayor a 1

  Scenario: La paginación no repite películas entre páginas
    When hago GET a "/movie/popular" con parámetro "page" igual a "1"
    And guardo los IDs de la página 1
    When hago GET a "/movie/popular" con parámetro "page" igual a "2"
    Then los IDs de la página 2 no deben coincidir con los de la página 1

  Scenario: Solicitar una página inválida retorna error
    When hago GET a "/movie/popular" con parámetro "page" igual a "99999"
    Then el código de respuesta debe ser 422

  # ── Detalle de película ─────────────────────────────────────

  #@smoke
  Scenario: Obtener detalle de una película por ID válido
    When hago GET a "/movie/550"
    Then el código de respuesta debe ser 200
    And la propiedad "title" debe ser igual a "Fight Club"
    And la propiedad "id" debe ser igual a 550

  Scenario: El detalle incluye información financiera
    When hago GET a "/movie/550"
    Then el código de respuesta debe ser 200
    And la respuesta debe contener la propiedad "budget"
    And la respuesta debe contener la propiedad "revenue"
    And la respuesta debe contener la propiedad "runtime"

  Scenario: El detalle incluye géneros como array
    When hago GET a "/movie/550"
    Then el código de respuesta debe ser 200
    And la lista "genres" debe tener al menos 1 elemento

  Scenario: Obtener película con ID inexistente retorna 404
    When hago GET a "/movie/999999999"
    Then el código de respuesta debe ser 404
    And la respuesta debe contener la propiedad "status_message"

  # ── Géneros ─────────────────────────────────────────────────

  Scenario: Obtener lista de géneros de películas
    When hago GET a "/genre/movie/list"
    Then el código de respuesta debe ser 200
    And la lista "genres" debe tener al menos 1 elemento

  Scenario: Cada género tiene id y nombre
    When hago GET a "/genre/movie/list"
    Then el código de respuesta debe ser 200
    And cada género debe tener "id" y "name"

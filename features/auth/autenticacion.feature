# ─────────────────────────────────────────────────────────────
# Feature: Autenticación con API Key
# API target: The Movie Database (TMDB)
# Valida el manejo de credenciales válidas e inválidas
# ─────────────────────────────────────────────────────────────

@auth @regression
Feature: Autenticación — Validación de API Key

  Como consumidor de la API de TMDB
  Quiero que la API proteja sus endpoints
  Para que solo usuarios autorizados accedan a los datos

  # ── API Key válida ──────────────────────────────────────────

  #@smoke
  Scenario: Acceder con API key válida retorna 200
    Given que uso mi API key válida
    When hago GET a "/movie/popular"
    Then el código de respuesta debe ser 200

  # ── API Key inválida ────────────────────────────────────────

  #@smoke
  Scenario: Acceder sin API key retorna 401
    Given que no envío API key en la petición
    When hago GET a "/movie/popular" sin autenticación
    Then el código de respuesta debe ser 401
    And la respuesta debe contener la propiedad "status_message"
    And la propiedad "status_code" debe ser igual a 7
  #@smoke
  Scenario: Acceder con API key incorrecta retorna 401
    Given que uso una API key inválida "api_key_falsa_12345"
    When hago GET a "/movie/popular" con la key inválida
    Then el código de respuesta debe ser 401
    And la propiedad "status_code" debe ser igual a 7

  # ── Endpoints protegidos ────────────────────────────────────

  Scenario: El detalle de película también requiere autenticación
    Given que no envío API key en la petición
    When hago GET a "/movie/550" sin autenticación
    Then el código de respuesta debe ser 404
  @smoke
  Scenario: La búsqueda también requiere autenticación
    Given que no envío API key en la petición
    When busco a "Inception" sin autenticación
    Then el código de respuesta debe ser 401

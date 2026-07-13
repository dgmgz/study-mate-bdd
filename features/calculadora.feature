Feature: Calculadora
  Como estudiante de Study Mate
  quiero disponer de una calculadora con las operaciones aritméticas básicas
  para poder comprobar los resultados de mis ejercicios

  Scenario: Suma de dos valores
    Given he introducido el número 7 y el número 3
    When sumo los dos números
    Then el resultado debe ser 10

  Scenario: Resta de dos valores
    Given he introducido el número 7 y el número 3
    When resto los dos números
    Then el resultado debe ser 4

  Scenario: Multiplicación de dos valores
    Given he introducido el número 7 y el número 3
    When multiplico los dos números
    Then el resultado debe ser 21

  Scenario: División de dos valores
    Given he introducido el número 12 y el número 3
    When divido los dos números
    Then el resultado debe ser 4

# Study Mate — Proyecto BDD con Cucumber (JavaScript)

Proyecto de desarrollo dirigido por comportamiento (BDD) realizado para la
**Actividad Extraordinaria** de la asignatura *Ingeniería del Software Avanzada*.

Contiene:

1. El resultado del **tutorial de 10 minutos** de Cucumber
   (`features/is_it_friday_yet.feature`), realizado en JavaScript.
2. La prueba **`calculadora.feature`** con cuatro escenarios (suma, resta,
   multiplicación y división), la definición de sus pasos
   (`features/step_definitions/calculadora_steps.js`) y la implementación de la
   funcionalidad de la calculadora (`src/calculadora.js`).

Todo el desarrollo se ha realizado siguiendo el ciclo **red-green-refactor**:
primero se escribe la prueba (que falla) y a continuación se implementa la
funcionalidad mínima que la hace pasar. El historial de *commits* de git refleja
esta secuencia.

## Requisitos

- Node.js 18 o superior.
- Dependencias del proyecto: `npm install`.

## Ejecución de las pruebas

```bash
npm test
```

Este comando ejecuta `cucumber-js`, que localiza todos los ficheros `.feature`
de la carpeta `features/` y ejecuta los pasos definidos en
`features/step_definitions/`.

## Estructura

```
.
├── features
│   ├── calculadora.feature
│   ├── is_it_friday_yet.feature
│   └── step_definitions
│       ├── calculadora_steps.js
│       └── stepdefs.js
├── src
│   └── calculadora.js
├── package.json
└── README.md
```

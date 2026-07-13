const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');
const Calculadora = require('../../src/calculadora');

Given('he introducido el número {int} y el número {int}', function (a, b) {
  this.calculadora = new Calculadora();
  this.a = a;
  this.b = b;
});

When('sumo los dos números', function () {
  this.resultado = this.calculadora.suma(this.a, this.b);
});

Then('el resultado debe ser {int}', function (esperado) {
  assert.strictEqual(this.resultado, esperado);
});

When('resto los dos números', function () {
  this.resultado = this.calculadora.resta(this.a, this.b);
});

When('multiplico los dos números', function () {
  this.resultado = this.calculadora.multiplica(this.a, this.b);
});

When('divido los dos números', function () {
  this.resultado = this.calculadora.divide(this.a, this.b);
});

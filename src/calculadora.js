class Calculadora {
  suma(a, b) {
    return a + b;
  }

  resta(a, b) {
    return a - b;
  }

  multiplica(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      throw new Error('No es posible dividir entre cero');
    }
    return a / b;
  }
}

module.exports = Calculadora;

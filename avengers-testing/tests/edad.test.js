const { calcularEdad } = require('../src/edad');

test('calcularEdadActual', () => {
    const resultado = calcularEdad(2006, 2026);

    expect(resultado).toBe(20);
});
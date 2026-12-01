const { calcularEnergiaRestante } = require('../src/energia');

test('calcularEnergiaRestante', () => {
    const resultado = calcularEnergiaRestante(100, 5, 10);

    expect(resultado).toBe(50);
});




test(`calcula la energia de una mision de reconocimiento`,()=>{
    const resultado = calcularEnergiaRestante(80, 3, 15);
    expect (resultado).toBe(35);
});


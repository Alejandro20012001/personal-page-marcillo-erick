const {calcularAutonimiaVuelo} =
  require('../../../src/matches/toBe/calcularAutonomiaVuelo');
describe ('Autonomia de vuelo de Iron man', () => {

    test ('calculo losd minitos de vuelo', () => {
        const energia = 100;
        const consumo = 5;
        const resultado = 
          calcularAutonimiaVuelo(energia,consumo);
        expect (resultado).toBe(17); 
    });
    test('calculo los minutos de vuelo con reserva', () => {
        const resultado =
           calcularAutonimiaVuelo(20,5);
        expect(resultado).toBe(1);
    });

    test ('calculo los minutos de vuelo con reserva insuficiente', () => {
        const resultado = 
         calcularAutonimiaVuelo(10,5);
        expect(resultado).toBe(0);
    });
});